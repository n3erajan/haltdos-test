var FirewallRules = (function() {
    var rules = [];
    var actions = ["DROP", "RECORD", "BYPASSED", "TMP_BLACKLIST", "REDIRECT", "SEND_CAPTCHA", "SEND_CRYPTO_CHALLENGE", "SEND_RESPONSE", "SEND_RESPONSE_WITHOUT_CODE", "SET_RESPONSE_CODE", "TARPIT", "NO_ACTION", "SKIP_LEARNING", "EMPTY_RESPONSE", "TERMINATE_CONNECTION", "BLOCK_USER_SESSION"];

    var reloadTable = function() {
        var rows = "";
        for (var i = 0; i < rules.length; i++) {
            let rule = rules[i];
            var row = '<li class="chat-contact-list-item" id="' + rule.ruleId + '">';
            row += '<a href="javascript:FirewallRules.edit(\'' + i + '\');" class="d-flex align-items-center">';
            row += '<div class="chat-contact-info flex-grow-1">';
            row += '<h6 class="chat-contact-info flex-grow-1 mb-1">' + PlatformUtils.htmlEncode(rule.ruleName) + '</h6>'
            row += '<small class="d-block mb-0 text-muted">' + PlatformUtils.htmlEncode(rule.ruleId) + '</small>';
            row += '</div>';
            row += '<div></div>';
            row += '</a>';
            row += '<div class="flex-shrink-0">';
            if (App.showActionsWithMinAccess("READ_WRITE") == true) {
                row += '<a class="fs-4 pt-2 bx bx-trash cursor-pointer d-inline-block align-middle text-primary" href="javascript:FirewallRules.showDeleteModal(\'' + PlatformUtils.htmlEncode(rule.ruleId) + '\',\'' + PlatformUtils.htmlEncode(rule.ruleName) + '\')"></a>';
            }

            row += '</div></li><hr />';
            rows += row;
        }

        $("#itemList").html("");
        $("#itemList").html(rows);
    };

    return {
        init: function() {
            RuleUtils.init(false, false, actions);
            $(".evaluationPhase").hide();
            PlatformUtils.initPageTable();
            App.showContentWithAppAndFeatureAccess();
            App.load("/v1/stack/" + App.currentStack() + "/adc", {
                referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:FIREWALL"
            },
            function(settings) {
                rules = settings.rules;
                PlatformUtils.updatePageAction(true, rules, 0, 1, rules.length);
                reloadTable();
                App.load("/v1/stack/" + App.currentStack() + "/contents", {
                    referenceId: App.currentListenerId(),
                    type: 'ERROR_PAGE'
                },
                function(conf) {
                    var contentList = conf;
                    var options = '';
                    for (var i = 0; i < contentList.length; i++) {
                        options += '<option value="' + contentList[i].contentId + '">' + contentList[i].name + '</option>';
                    }

                    $("#errorPage").html('');
                    $("#errorPage").append(options);
                    $('#addErrorRuleModal').modal('show');
                    $("#errorPage").prop("selectedIndex", 0);
                });
            });
        },
        showAddRuleModal: function(ruleIndex) {
            PlatformUtils.hideError();
            PlatformUtils.setPreview("show-preview");
            if (rules[ruleIndex]) {
                PlatformUtils.clearSidebarListSelection(rules[ruleIndex].ruleId);
            } else {
                PlatformUtils.clearSidebarListSelection();
                $("#criteriaDiv").addClass("d-none");
            }
            let rule = CommonUtils.clone(rules[ruleIndex]);
            if (rule == null) {
                $("#ruleIndex").val(-1);
                $(".rule").removeClass("event-active");
                rule = {
                    "ruleIndex": -1,
                    "ruleName": "",
                    "message": "",
                    "priority": 0,
                    "domain": "",
                    "pattern": "",
                    "condition": "PATTERN_EXISTS",
                    "scope": {
                        "uri": "",
                        "method": "NONE"
                    },
                    "search": [],
                    "action": {
                        "action": "RECORD",
                        "fileIdentifier": "",
                        "responseCode": "",
                        "parameter": ""
                    }
                };
            } else {
                $("#ruleIndex").val(ruleIndex);
                $(".rule").removeClass("event-active");
                $("#" + rule.ruleId).addClass("event-active");
            }

            $("#ruleId").val(rule.ruleId);
            $("#ruleName").val(rule.ruleName);
            $("#ruleMessage").val(rule.message);
            $("#rulePriority").val(rule.priority);
            $("#actionType").val(rule.action.action).change();
            $("#actionParameter").val(RuleUtils.getActionParam(rule.action));
            $("#errorPage").val(rule.action.fileIdentifier);
            $("#uri").val(rule.scope.uri);
            $("#method").val(rule.scope.method).change();
            $("#matchPattern").val(rule.pattern);
            $("#matchCondition").val(rule.condition);
            RuleUtils.loadTable(rule.search);
        },
        addRule: function(source) {
            let ruleNameList = [];
            var ruleIndex = parseInt(PlatformUtils.getTrimmedValue("ruleIndex"));
            for (let index = 0 ; index < rules.length; index++) {
                if(ruleIndex !== -1 && index == ruleIndex ){
                    continue;
                }

                ruleNameList.push(rules[index].ruleName);
            }

            try {
                Validations.name($("#ruleName"));
                Validations.notInList($("#ruleName"), ruleNameList, false);
                Validations.message($("#ruleMessage"),false);
                Validations.numberInRange($("#rulePriority"), 0, 2147483647);
                Validations.lengthInRange($("#uri"), null, 1024, true);
                Validations.inList($("#method"), ["NONE", "GET", "HEAD", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"], false);
                Validations.lengthInRange($("#matchPattern"), 1, 1024);
                Validations.inList($("#matchCondition"), ["PATTERN_EXISTS", "PATTERN_NOT_EXISTS"]);
                RuleUtils.validateAction();
            } catch (e) {
                PlatformUtils.showError(e.source, e.message);
                return;
            }

            let rule = {};
            rule.ruleId = RuleUtils.getRuleId(rules);
            let action = "EDIT";
            if (rule.ruleId == null) {
                action = "ADD";
            }

            rule.search = RuleUtils.getCriteriaList();
            rule.ruleName = PlatformUtils.getTrimmedValue("ruleName");
            rule.message = PlatformUtils.getTrimmedValue("ruleMessage");
            rule.priority = PlatformUtils.getTrimmedValue("rulePriority");
            rule.pattern = PlatformUtils.getTrimmedValue("matchPattern");
            rule.condition = PlatformUtils.getTrimmedValue("matchCondition");
            rule.scope = {};
            rule.scope.uri = PlatformUtils.getTrimmedValue("uri");
            rule.scope.method = PlatformUtils.getTrimmedValue("method");
            rule.action = RuleUtils.getRuleAction();

            rule.conditions = RuleUtils.getCriteriaList();

            App.save('POST',
                source,
                "/v1/stack/" + App.currentStack() + "/adc", {
                    referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:FIREWALL",
                    configuration: JSON.stringify(rule),
                    action: action,
                },
                "NORMAL_ACTION",
                null,
                FirewallRules.init);
        },
        edit: function(id) {
            var ruleIndex = parseInt(id);
            if (!rules[ruleIndex]) {
                return;
            }

            FirewallRules.showAddRuleModal(ruleIndex);
        },
        showDeleteModal: function(FirewallId, FirewallName) {
            $("#deleteFirewallName").text(FirewallName);
            $("#deleteFirewallId").val(FirewallId);
            $('#deleteFirewallModal').modal('show');
        },
        delete: function(source) {
            var ruleId = PlatformUtils.getTrimmedValue("deleteFirewallId");
            App.save('POST',
                source,
                "/v1/stack/" + App.currentStack() + "/adc", {
                    referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:FIREWALL",
                    configuration: ruleId,
                    action: "DELETE",
                },
                "MODAL_ACTION",
                "deleteFirewallModal",
                FirewallRules.init);
        }
    }
})();

$(document).ready(function() {
    App.fetchPlan(FirewallRules.init);
});

var ResponseRules = (function() {
    var rules = [];
    var actions = ["NO_ACTION", "TMP_BLACKLIST", "TARPIT", "SEND_RESPONSE_WITHOUT_CODE", "EMPTY_RESPONSE", "EMBED_FINGERPRINT", "REPLACE", "REPLACE_ALL", "BLOCK_USER_SESSION"];

    var reloadTable = function() {
        var rows = "";
        for (var i = 0; i < rules.length; i++) {
            let rule = rules[i];
            var row = '<li class="chat-contact-list-item" id="' + rule.ruleId + '">';
            row += '<a href="javascript:ResponseRules.edit(\'' + i + '\');" class="d-flex align-items-center">';
            row += '<div class="chat-contact-info flex-grow-1">';
            row += '<h6 class="chat-contact-info flex-grow-1 mb-1">' + PlatformUtils.htmlEncode(rule.ruleName) + '</h6>'
            row += '<small class="d-block mb-0 text-muted">' + PlatformUtils.htmlEncode(rule.ruleId) + '</small>';
            row += '</div>';
            row += '<div></div>';
            row += '</a>';
            row += '<div class="flex-shrink-0">';
            if (App.showActionsWithMinAccess("READ_WRITE") == true) {
                row += '<a class="fs-4 pt-2 bx bx-trash cursor-pointer d-inline-block align-middle text-primary" href="javascript:ResponseRules.showDeleteModal(\'' + PlatformUtils.htmlEncode(rule.ruleId) + '\',\'' + PlatformUtils.htmlEncode(rule.ruleName) + '\')"></a>';
            }

            row += '</div></li><hr />';
            rows += row;
        }

        $("#itemList").html("");
        $("#itemList").html(rows);
    };

    return {
        init: function() {
            $(".evaluationPhase").hide();
            RuleUtils.init(true, false, actions);
            PlatformUtils.initPageTable();
            App.showContentWithAppAndFeatureAccess();
            App.load("/v1/stack/" + App.currentStack() + "/adc", {
                referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:RESPONSE"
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
            $("#responseFilteringError").hide();
            let rule = CommonUtils.clone(rules[ruleIndex]);
            if (rule == null) {
                $("#ruleIndex").val(-1);
                $(".rule").removeClass("event-active");
                rule = {
                    "ruleIndex": -1,
                    "ruleName": "",
                    "message": "",
                    "priority": 0,
                    "scope": {
                        "uri": "",
                        "method": "NONE"
                    },
                    "action": {
                        "action": "NO_ACTION",
                        "fileIdentifier": "",
                        "responseCode": "",
                        "parameter": ""
                    },
                    "search": [],
                    "filter": {
                        "find": "",
                        "replace": "",
                        "filter": "HTTP_TO_HTTPS"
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
            $("#filter").val(rule.filter.filter);
            $("#actionType").val(rule.action.action).change();
            $("#actionParameter").val(RuleUtils.getActionParam(rule.action));
            $("#find").val(rule.filter.find);
            $("#replace").val(rule.filter.replace);
            $("#errorPage").val(rule.action.fileIdentifier);
            $("#uri").val(rule.scope.uri);
            $("#method").val(rule.scope.method);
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
                Validations.message($("#ruleMessage"), false);
                Validations.numberInRange($("#rulePriority"), 0, 2147483647);
                Validations.lengthInRange($("#uri"), null, 1024, true);
                Validations.inList($("#method"), ["NONE", "GET", "HEAD", "POST", "PUT", "DELETE", "OPTIONS"], false);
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

            rule.ruleName = PlatformUtils.getTrimmedValue("ruleName");
            rule.message = PlatformUtils.getTrimmedValue("ruleMessage");
            rule.scope = {};
            rule.scope.uri = PlatformUtils.getTrimmedValue("uri");
            rule.scope.method = PlatformUtils.getTrimmedValue("method");
            rule.filter = {};
            rule.filter.find = PlatformUtils.getTrimmedValue("find");
            rule.filter.replace = PlatformUtils.getTrimmedValue("replace");
            rule.filter.filter = PlatformUtils.getTrimmedValue("filter");
            rule.search = RuleUtils.getCriteriaList();
            rule.action = RuleUtils.getRuleAction();
            App.save('POST',
                source,
                "/v1/stack/" + App.currentStack() + "/adc", {
                    referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:RESPONSE",
                    configuration: JSON.stringify(rule),
                    action: action,
                },
                "NORMAL_ACTION",
                null,
                ResponseRules.init);
        },
        edit: function(id) {
            var ruleIndex = parseInt(id);
            if (!rules[ruleIndex]) {
                return;
            }

            ResponseRules.showAddRuleModal(parseInt(ruleIndex));
        },
        showDeleteModal: function(ResId,ResName) {
			$("#deleteResponseName").text(ResName);
            $("#deleteResponseId").val(ResId);
            $('#deleteResponseModal').modal('show');
        },
        delete: function(source) {
            var ruleId = PlatformUtils.getTrimmedValue("deleteResponseId");
            App.save('POST',
                source,
                "/v1/stack/" + App.currentStack() + "/adc", {
                    referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:RESPONSE",
                    configuration: ruleId,
                    action: "DELETE",
                },
                "MODAL_ACTION",
                "deleteResponseModal",
                ResponseRules.init);
        }
    }
})();

$(document).ready(function() {
    App.fetchPlan(ResponseRules.init);
});

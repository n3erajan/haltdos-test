var WhitelistRules = (function() {
    var rules = [];

    var reloadTable = function() {
        var rows = "";
        for (var i = 0; i < rules.length; i++) {
            var rule = rules[i];
            var row = '<li class="chat-contact-list-item" id="' + rule.ruleId + '">';
            row += '<a href="javascript:WhitelistRules.edit(\'' + i + '\');" class="d-flex align-items-center">';
            row += '<div class="chat-contact-info flex-grow-1">';
            row += '<h6 class="chat-contact-info flex-grow-1 mb-1">' + PlatformUtils.htmlEncode(rule.ruleName) + '</h6>'
            row += '<small class="d-block mb-0 text-muted">' + PlatformUtils.htmlEncode(rule.ruleId) + '</small>';
            row += '</div>';
            row += '<div></div>';
            row += '</a>';
            row += '<div class="flex-shrink-0">';
            if (App.showActionsWithMinAccess("READ_WRITE") == true) {
                row += '<a class="fs-4 pt-2 bx bx-trash cursor-pointer d-inline-block align-middle text-primary" href="javascript:WhitelistRules.showDeleteModal(\'' + PlatformUtils.htmlEncode(rule.ruleId) + '\',\'' + PlatformUtils.htmlEncode(rule.ruleName) + '\')"></a>';
            }

            row += '</div></li><hr />';
            rows += row;
        }

        $("#itemList").html("");
        $("#itemList").html(rows);
    };

    return {
        init: function() {
            RuleUtils.init(false, false);
            $(".evaluationPhase").hide();
            PlatformUtils.initPageTable();
            App.showContentWithAppAndFeatureAccess();
            PlatformUtils.initSelect2("whitelistRuleIds", "Rule IDs", true);
            App.load("/v1/stack/" + App.currentStack() + "/adc", {
                referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:WHITELIST"
            },
            function(settings) {
                rules = settings.rules;
                PlatformUtils.updatePageAction(true, rules, 0, 1, rules.length);
                reloadTable();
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
            $("#whitelistRuleError").hide();
            rule = CommonUtils.clone(rules[ruleIndex]);
            if (rule == null) {
                $("#ruleIndex").val(-1);
                $(".rule").removeClass("event-active");
                $("#delete").removeClass("d-inline-block");
                $("#delete").addClass("d-none");
                rule = {
                    "id": -1,
                    "ruleName": "",
                    "message": "",
                    "domain": '',
                    "priority": 0,
                    "search": [],
                    "exclusions": [],
                    "ruleList": [],
                    "scope": {
                        "uri": "",
                        "method": "NONE"
                    }
                };
            } else {
                $("#ruleIndex").val(ruleIndex);
                $("#delete").addClass("d-inline-block");
                $("#delete").removeClass("d-none");
                $(".rule").removeClass("event-active");
                $("#" + rule.ruleId).addClass("event-active");
            }

            $("#whitelistRuleId").val(rule.referenceId);
            $("#ruleName").val(rule.ruleName);
            $("#ruleMessage").val(rule.message);
            $("#rulePriority").val(rule.priority);
            $("#uri").val(rule.scope.uri);
            $("#method").val(rule.scope.method);
            PlatformUtils.loadListInSelect2("whitelistRuleIds", rule.ruleList, true);
            RuleUtils.loadTable(rule.search);
        },
        addRule: function(source) {
            let ruleList = PlatformUtils.getTrimmedValue("whitelistRuleIds");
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
                Validations.lengthInRange($("#uri"), 1, 1024, false);
                for (var i = 0; i < ruleList.length; i++) {
                    Validations.numberFromData($("#whitelistRuleIds"), ruleList[i], true);
                    Validations.lengthInRangeFromData($("#whitelistRuleIds"), ruleList[i], 9, 9, true);
                }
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

            rule.ruleList = ruleList;
            rule.ruleName = PlatformUtils.getTrimmedValue("ruleName");
            rule.message = PlatformUtils.getTrimmedValue("ruleMessage");
            rule.priority = PlatformUtils.getTrimmedValue("rulePriority");
            rule.scope = {};
            rule.scope.uri = PlatformUtils.getTrimmedValue("uri");
            rule.scope.method = PlatformUtils.getTrimmedValue("method");
            rule.search = RuleUtils.getCriteriaList();
            App.save('POST',
                source,
                "/v1/stack/" + App.currentStack() + "/adc", {
                    referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:WHITELIST",
                    configuration: JSON.stringify(rule),
                    action: action,
                },
                "NORMAL_ACTION",
                null,
                WhitelistRules.init);
        },
        edit: function(id) {
            var ruleIndex = parseInt(id);
            if (!rules[ruleIndex]) {
                return;
            }

            WhitelistRules.showAddRuleModal(parseInt(ruleIndex));
        },
        showDeleteModal: function(WhiteId,WhiteName) {
            $("#deleteWhitelistId").val(WhiteId);
             $("#deleteWhitelistName").text(WhiteName);
            $('#deleteWhitelistModal').modal('show');
        },
        delete: function(source) {
            var ruleId = PlatformUtils.getTrimmedValue("deleteWhitelistId");
            App.save('POST',
                source,
                "/v1/stack/" + App.currentStack() + "/adc", {
                    referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:WHITELIST",
                    configuration: ruleId,
                    action: "DELETE",
                },
                "MODAL_ACTION",
                "deleteWhitelistModal",
                WhitelistRules.init);
        }
    }
})();

$(document).ready(function() {
    WhitelistRules.init();
});

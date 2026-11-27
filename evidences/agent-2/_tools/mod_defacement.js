var DefacementRules = (function() {
    var supportedActions = ["NO_ACTION", "EMPTY_RESPONSE"];
    var rules = [];

    var reloadTable = function() {
        var rows = "";
        for (var i = 0; i < rules.length; i++) {
            var rule = rules[i];
            var row = '<li class="chat-contact-list-item" id="' + rule.ruleId + '">';
            row += '<a href="javascript:DefacementRules.edit(\'' + i + '\');" class="d-flex align-items-center">';
            row += '<div class="chat-contact-info flex-grow-1">';
            row += '<h6 class="chat-contact-info flex-grow-1 mb-1">' + PlatformUtils.htmlEncode(rule.ruleName) + '</h6>'
            row += '<small class="d-block mb-0 text-muted">' + PlatformUtils.htmlEncode(rule.ruleId) + '</small>';
            row += '</div>';
            row += '<div></div>';
            row += '</a>';
            row += '<div class="flex-shrink-0">';
            if (App.showActionsWithMinAccess("READ_WRITE") == true) {
                row += '<a class="fs-4 pt-2 bx bx-trash cursor-pointer d-inline-block align-middle text-primary" href="javascript:DefacementRules.showDeleteModal(\'' + PlatformUtils.htmlEncode(rule.ruleId) + '\',\'' + PlatformUtils.htmlEncode(rule.ruleName) + '\')"></a>';
            }

            row += '</div></li><hr />';
            rows += row;
        }

        $("#itemList").html("");
        $("#itemList").html(rows);
    };

    return {
        init: function() {
            RuleUtils.init(false, false, supportedActions);
            PlatformUtils.initPageTable();
            App.showContentWithAppAndFeatureAccess();
            PlatformUtils.loadListInSelect("phase", ["RESPONSE"], true)
            App.load("/v1/stack/" + App.currentStack() + "/adc", {
                referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:"+  App.currentProfile() +":RULES:DEFACEMENT"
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
            }
            let rule = CommonUtils.clone(rules[ruleIndex]);
            if ((rule == undefined) || (rule == null)) {
                $("#ruleIndex").val(-1);
                $(".rule").removeClass("event-active");
                rule = {
                    "ruleIndex": -1,
                    "ruleName": "",
                    "message": "",
                    "priority": "0",
                    "scope": {
                        "uri": "",
                        "method": "NONE",
                        "phase": "RESPONSE"
                    },
                    "action": {
                        "action": "RECORD",
                    },
                };
            } else {
                $("#ruleIndex").val(ruleIndex);
                $(".rule").removeClass("event-active");
                $("#" + rule.ruleId).addClass("event-active");
            }

            $("#ruleName").val(rule.ruleName);
            $("#ruleMessage").val(rule.message);
            $("#rulePriority").val(rule.priority);
            $("#actionType").val(rule.action.action).change();
            $("#uri").val(rule.scope.uri);
            $("#method").val(rule.scope.method);
            $("#eval").val(rule.evaluation);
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
                Validations.inList($("#method"), ["NONE", "GET", "HEAD", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"], false);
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

            rule.scope = {};
            rule.scope.uri = PlatformUtils.getTrimmedValue("uri");
            rule.scope.method = PlatformUtils.getTrimmedValue("method");
            rule.scope.phase = PlatformUtils.getTrimmedValue("phase");
            rule.evaluation = PlatformUtils.getTrimmedValue("eval");
            rule.ruleName = PlatformUtils.getTrimmedValue("ruleName");
            rule.message = PlatformUtils.getTrimmedValue("ruleMessage");
            rule.priority = PlatformUtils.getTrimmedValue("rulePriority");
            rule.action = RuleUtils.getRuleAction();

            App.save('POST',
                source,
                "/v1/stack/" + App.currentStack() + "/adc", {
                    referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:"+  App.currentProfile() +":RULES:DEFACEMENT",
                    configuration: JSON.stringify(rule),
                    action: action,
                },
                "NORMAL_ACTION",
                null,
                DefacementRules.init);
        },
        edit: function(id) {
         var ruleIndex = parseInt(id);
            if (!rules[ruleIndex]) {
                return;
            }

            DefacementRules.showAddRuleModal(parseInt(ruleIndex));
        },
        showDeleteModal: function(defacementId,defacementName){
            $("#deleteDefacementName").text(defacementName);
            $("#deleteDefacementId").val(defacementId);
            $("#deleteDefacementModal .alert").hide();
            $('#deleteDefacementModal').modal('show');
        },
        delete: function(source) {
            var ruleId = PlatformUtils.getTrimmedValue("deleteDefacementId");
            App.save('POST',
                source,
                "/v1/stack/" + App.currentStack() + "/adc", {
                    referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:"+  App.currentProfile() +":RULES:DEFACEMENT",
                    configuration: ruleId,
                    action: "DELETE",
                },
                "MODAL_ACTION",
                "deleteDefacementModal",
                DefacementRules.init);
        }
    }
})();

$(document).ready(function() {
    DefacementRules.init();
});

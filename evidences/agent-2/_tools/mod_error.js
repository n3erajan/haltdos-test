var ErrorRules = (function() {
    var supportedActions = ["NO_ACTION", "SEND_RESPONSE_WITHOUT_CODE"];
    var rules = [];

    var reloadTable = function() {
        var rows = "";
        for (var i = 0; i < rules.length; i++) {
            var rule = rules[i];
            var row = '<li class="chat-contact-list-item" id="' + rule.ruleId + '">';
            row += '<a href="javascript:ErrorRules.edit(\'' + i + '\');" class="d-flex align-items-center">';
            row += '<div class="chat-contact-info flex-grow-1">';
            row += '<h6 class="chat-contact-info flex-grow-1 mb-1">' + PlatformUtils.htmlEncode(rule.ruleName) + '</h6>'
            row += '<small class="d-block mb-0 text-muted">' + PlatformUtils.htmlEncode(rule.ruleId) + '</small>';
            row += '</div>';
            row += '<div></div>';
            row += '</a>';
            row += '<div class="flex-shrink-0">';
            if (App.showActionsWithMinAccess("READ_WRITE") == true) {
                row += '<a class="fs-4 pt-2 bx bx-trash cursor-pointer d-inline-block align-middle text-primary" href="javascript:ErrorRules.showDeleteModal(\'' + PlatformUtils.htmlEncode(rule.ruleId) + '\',\'' + PlatformUtils.htmlEncode(rule.ruleName) + '\')"></a>';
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
            PlatformUtils.initSelect2("codes", "Error Codes", false);
            App.load("/v1/stack/" + App.currentStack() + "/adc", {
                referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:"+  App.currentProfile() +":RULES:ERROR"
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
                rule = CommonUtils.clone(rules[ruleIndex]);
                if ((rule == undefined) || (rule == null)) {
                    $("#ruleIndex").val(-1);
                    $(".rule").removeClass("event-active");
                    $("#delete").removeClass("d-inline-block");
                    $("#delete").addClass("d-none");
                    rule = {
                        "ruleIndex": -1,
                        "ruleName": "",
                        "priority": "0",
                        "message": "",
                        "scope": {
                            "uri": "",
                            "method": "NONE"
                        },
                        "codes": [],
                        "action": {
                            "action": "NO_ACTION",
                            "fileIdentifier": ""
                        }
                    };
                } else {
                    $("#ruleIndex").val(ruleIndex);
                    $("#delete").addClass("d-inline-block");
                    $("#delete").removeClass("d-none");
                    $(".rule").removeClass("event-active");
                    $("#" + rule.ruleId).addClass("event-active");
                }
    
                $("#ruleName").val(rule.ruleName);
                $("#ruleMessage").val(rule.message);
                $("#rulePriority").val(rule.priority);
                $("#uri").val(rule.scope.uri);
                $("#method").val(rule.scope.method);
                $("#actionType").val(rule.action.action).change();;
                $("#codes").val(rule.codes).trigger('change');
                $("#errorPage").val(rule.action.fileIdentifier).change();
            });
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
                Validations.inList($("#codes"), WafConstants.getErrorCodes(), false);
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

            rule.codes = [];
            rule.scope = {};
            rule.scope.uri = PlatformUtils.getTrimmedValue("uri");
            rule.scope.method = PlatformUtils.getTrimmedValue("method");
            rule.ruleName = PlatformUtils.getTrimmedValue("ruleName");
            rule.message = PlatformUtils.getTrimmedValue("ruleMessage");
            rule.priority = PlatformUtils.getTrimmedValue("rulePriority");
            rule.action = {};
            rule.action = RuleUtils.getRuleAction();
            if (rule.action.action == "SEND_RESPONSE_WITHOUT_CODE") {
                rule.action.fileIdentifier = PlatformUtils.getTrimmedValue("errorPage");
            }

            var codes = PlatformUtils.getTrimmedValue("codes");
            for (var i = 0; i < codes.length; i++) {
                rule.codes.push(parseInt(codes[i]));
            }

            App.save('POST',
                source,
                "/v1/stack/" + App.currentStack() + "/adc", {
                    referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:"+  App.currentProfile() +":RULES:ERROR",
                    configuration: JSON.stringify(rule),
                    action: action,
                },
                "NORMAL_ACTION",
                null,
                ErrorRules.init);
        },
        edit: function(id) {
         var ruleIndex = parseInt(id);
            if (!rules[ruleIndex]) {
                return;
            }

            ErrorRules.showAddRuleModal(parseInt(ruleIndex));
        },
        showDeleteModal: function(errorId,errorName){
			$("#deleteErrorName").text(errorName);
            $("#deleteErrorId").val(errorId);
            $("#deleteErrorModal .alert").hide();
            $('#deleteErrorModal').modal('show');
        },
        delete: function(source) {
            var ruleId = PlatformUtils.getTrimmedValue("deleteErrorId");
            App.save('POST',
                source,
                "/v1/stack/" + App.currentStack() + "/adc", {
                    referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:"+  App.currentProfile() +":RULES:ERROR",
                    configuration: ruleId,
                    action: "DELETE",
                },
                "MODAL_ACTION",
                "deleteErrorModal",
                ErrorRules.init);
        }
    }
})();

$(document).ready(function() {
    ErrorRules.init();
});

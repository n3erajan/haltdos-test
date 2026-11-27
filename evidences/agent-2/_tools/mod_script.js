var ScriptRules = (function() {
    var rules = [];
    var actions = ["NO_ACTION", "DROP", "RECORD", "BYPASSED", "REDIRECT", "SEND_RESPONSE", "SEND_RESPONSE_WITHOUT_CODE", "SET_RESPONSE_CODE", "SEND_CAPTCHA", "SEND_CRYPTO_CHALLENGE", "TARPIT", "TMP_BLACKLIST", "SKIP_LEARNING", "TERMINATE_CONNECTION", "BLOCK_USER_SESSION"];
    var editor = null;

    var reloadTable = function() {
        var rows = "";
        for (var i = 0; i < rules.length; i++) {
            var rule = rules[i];
            var row = '<li class="chat-contact-list-item" id="' + rule.ruleId + '">';
            row += '<a href="javascript:ScriptRules.edit(\'' + i + '\');" class="d-flex align-items-center">';
            row += '<div class="chat-contact-info flex-grow-1">';
            row += '<h6 class="chat-contact-info flex-grow-1 mb-1">' + PlatformUtils.htmlEncode(rule.ruleName) + '</h6>'
            row += '<small class="d-block mb-0 text-muted">' + PlatformUtils.htmlEncode(rule.ruleId) + '</small>';
            row += '</div>';
            row += '<div></div>';
            row += '</a>';
            row += '<div class="flex-shrink-0">';
            if (App.showActionsWithMinAccess("READ_WRITE") == true) {
                row += '<a class="fs-4 pt-2 bx bx-trash cursor-pointer d-inline-block align-middle text-primary" href="javascript:ScriptRules.showDeleteModal(\'' + PlatformUtils.htmlEncode(rule.ruleId) + '\',\'' + PlatformUtils.htmlEncode(rule.ruleName) + '\')"></a>';
            }

            row += '</div></li><hr />';
            rows += row;
        }

        $("#itemList").html("");
        $("#itemList").html(rows);
    };

    var loadRule = function(rule) {
        $("#ruleId").val(rule.ruleId);
        $("#ruleName").val(rule.ruleName);
        $("#ruleMessage").val(rule.message);
        $("#rulePriority").val(rule.priority);
        editor.setValue(rule.script);
        $("#actionType").val(rule.action.action).change();
        $("#actionParameter").val(RuleUtils.getActionParam(rule.action));
        $("#uri").val(rule.scope.uri);
        $("#method").val(rule.scope.method);
        $("#phase").val(rule.scope.phase);
        $("#errorPage").val(rule.action.fileIdentifier);
    };

    return {
        init: function() {
            PlatformUtils.initEditorGlobal(function(ace) {
                PlatformUtils.loadEditor(ace, "editor", function(currentEditor) {
                    editor = currentEditor;
                    editor.getSession().setMode("ace/mode/lua");
                });

                RuleUtils.init(false, false, actions);
                $(".evaluationPhase").removeClass("d-none");
                PlatformUtils.initPageTable();
                App.showContentWithAppAndFeatureAccess();
                $("#ruleBtnDiv").removeClass("d-md-block");
                $("#ruleBtnDiv").addClass("d-none");
                App.load("/v1/stack/" + App.currentStack() + "/adc", {
                    referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:SCRIPT"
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
            });
        },
        getRules: function() {
            return JSON.stringify(rules);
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
            if (rule == null) {
                $("#ruleIndex").val(-1);
                $(".rule").removeClass("event-active");
                $("#delete").removeClass("d-inline-block");
                $("#delete").addClass("d-none");
                rule = {
                    "ruleIndex": -1,
                    "ruleName": "",
                    "message": "",
                    "priority": 0,
                    "scope": {
                        "uri": "",
                        "method": "NONE",
                        "phase": "REQUEST"
                    },
                    "script": "",
                    "action": {
                        "action": "RECORD",
                        "fileIdentifier": "",
                        "responseCode": "",
                        "parameter": ""
                    }
                };
            } else {
                $("#ruleIndex").val(ruleIndex);
                $("#delete").addClass("d-inline-block");
                $("#delete").removeClass("d-none");
                $(".rule").removeClass("event-active");
                $("#" + rule.ruleId).addClass("event-active");
            }

            rule = rule;
            loadRule(rule);
        },
        addRule: function(source) {
            let ruleNameList = [];
            var ruleIndex = parseInt(PlatformUtils.getTrimmedValue("ruleIndex"));
            for (let index = 0; index < rules.length; index++) {
                if (ruleIndex !== -1 && index == ruleIndex) {
                    continue;
                }

                ruleNameList.push(rules[index].ruleName);
            }

            try {
                Validations.name($("#ruleName"));
                Validations.notInList($("#ruleName"), ruleNameList, false);
                Validations.message($("#ruleMessage"), false);
                Validations.numberInRange($("#rulePriority"), 0, 2147483647);
                Validations.inList($("#phase"), ["REQUEST", "RESPONSE"]);
                Validations.inList($("#actionType"), actions);
                Validations.lengthInRange($("#uri"), 1, 1024, false);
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

            let ruleAction = PlatformUtils.getTrimmedValue("actionType");
            rule.ruleName = PlatformUtils.getTrimmedValue("ruleName");
            rule.script = editor.getValue();
            rule.message = PlatformUtils.getTrimmedValue("ruleMessage");
            rule.priority = PlatformUtils.getTrimmedValue("rulePriority");
            rule.scope = {};
            rule.scope.uri = PlatformUtils.getTrimmedValue("uri");
            rule.scope.phase = PlatformUtils.getTrimmedValue("phase");
            rule.scope.method = PlatformUtils.getTrimmedValue("method");
            rule.action = RuleUtils.getRuleAction();
            App.save('POST',
                source,
                "/v1/stack/" + App.currentStack() + "/adc", {
                referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:SCRIPT",
                configuration: JSON.stringify(rule),
                action: action,
            },
                "NORMAL_ACTION",
                null,
                ScriptRules.init);
        },
        edit: function(id) {
            var ruleIndex = parseInt(id);
            if (!rules[ruleIndex]) {
                return;
            }

            ScriptRules.showAddRuleModal(ruleIndex);
        },
        showDeleteModal: function(ScriptId, ScriptName) {
            $("#deleteScriptName").text(ScriptName);
            $("#deleteScriptId").val(ScriptId);
            $('#deleteScriptModal').modal('show');
        },
        delete: function(source) {
            var ruleId = PlatformUtils.getTrimmedValue("deleteScriptId");
            App.save('POST',
                source,
                "/v1/stack/" + App.currentStack() + "/adc", {
                referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:SCRIPT",
                configuration: ruleId,
                action: "DELETE",
            },
                "MODAL_ACTION",
                "deleteScriptModal",
                ScriptRules.init);
        }
    }
})();

$(document).ready(function() {
    ScriptRules.init();
});

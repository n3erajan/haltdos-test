var ValidationRules = (function() {
    var rules = [];
    var formats = ["WSDL", "XML", "JSON"];
    var actions = ["NO_ACTION", "DROP", "RECORD", "BYPASSED", "REDIRECT", "SEND_RESPONSE", "SEND_RESPONSE_WITHOUT_CODE", "SET_RESPONSE_CODE", "SEND_CAPTCHA", "SEND_CRYPTO_CHALLENGE", "TARPIT", "TMP_BLACKLIST", "SKIP_LEARNING", "TERMINATE_CONNECTION", "BLOCK_USER_SESSION"];
    var editor = null;

    var reloadTable = function() {
        var rows = "";
        for (var i = 0; i < rules.length; i++) {
            var rule = rules[i];
            var row = '<li class="chat-contact-list-item" id="' + rule.ruleId + '">';
            row += '<a href="javascript:ValidationRules.edit(\'' + i + '\');" class="d-flex align-items-center">';
            row += '<div class="chat-contact-info flex-grow-1">';
            row += '<h6 class="chat-contact-info flex-grow-1 mb-1">' + PlatformUtils.htmlEncode(rule.ruleName) + '</h6>';
            row += '<small class="d-block mb-0 text-muted">' + PlatformUtils.htmlEncode(rule.ruleId) + '</small>';
            row += '</div>';
            row += '<div></div>';
            row += '</a>';
            row += '<div class="flex-shrink-0">';
            if (App.showActionsWithMinAccess("READ_WRITE") == true) {
                row += '<a class="fs-4 pt-2 bx bx-trash cursor-pointer d-inline-block align-middle text-primary" href="javascript:ValidationRules.showDeleteModal(\'' + PlatformUtils.htmlEncode(rule.ruleId) + '\',\'' + PlatformUtils.htmlEncode(rule.ruleName) + '\')"></a>';
            }
            row += '</div></li><hr />';
            rows += row;
        }
        $("#itemList").html(rows);
    };

    var updateEditorMode = function(type) {
        if (editor == null) return;
        if (type === "JSON") {
            editor.getSession().setMode("ace/mode/json");
        } else {
            editor.getSession().setMode("ace/mode/xml");
        }

        $("#schemaContentLabel").text("Validation Content");
    };

    return {
        init: function() {
            PlatformUtils.initEditorGlobal(function(ace) {
                PlatformUtils.loadEditor(ace, "editor", function(currentEditor) {
                    editor = currentEditor;
                    editor.getSession().setMode("ace/mode/xml");
                });

                $("#format").html("");
                for (var i = 0; i < formats.length; i++) {
                    $("#format").append("<option value='" + PlatformUtils.htmlEncode(formats[i]) + "'>" + PlatformUtils.htmlEncode(formats[i]) + "</option>");
                }

                $("#format").on("change", function() {
                    updateEditorMode($(this).val());
                });

                RuleUtils.init(false, false, actions);
                $(".evaluationPhase").addClass("d-none");
                PlatformUtils.initPageTable();
                App.showContentWithAppAndFeatureAccess();
                $("#ruleBtnDiv").removeClass("d-md-block");
                $("#ruleBtnDiv").addClass("d-none");

                App.load("/v1/stack/" + App.currentStack() + "/adc", {
                    referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:VALIDATION"
                }, function(settings) {
                    rules = settings.rules;
                    PlatformUtils.updatePageAction(true, rules, 0, 1, rules.length);
                    reloadTable();
                    App.load("/v1/stack/" + App.currentStack() + "/contents", {
                        referenceId: App.currentListenerId(),
                        type: 'ERROR_PAGE'
                    }, function(conf) {
                        var options = '<option value="">Default Response</option>';
                        for (var i = 0; i < conf.length; i++) {
                            options += '<option value="' + conf[i].contentId + '">' + conf[i].name + '</option>';
                        }
                        $("#errorPage").html(options);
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
            var rule = CommonUtils.clone(rules[ruleIndex]);
            if (rule == null) {
                $("#ruleIndex").val(-1);
                $(".rule").removeClass("event-active");
                rule = {
                "ruleIndex": -1,
                "ruleName": "",
                "message": "",
                "priority": 0,
                "format": "WSDL",
                "content": "",
                "scope": { 
                    "uri": "",
                    "method": "NONE",
                    "phase": "REQUEST" 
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
            $("#format").val(rule.format);
            updateEditorMode(rule.format);
            editor.setValue(rule.content || "");
            $("#actionType").val(rule.action.action).change();
            $("#actionParameter").val(RuleUtils.getActionParam(rule.action));
            $("#uri").val(rule.scope.uri);
            $("#method").val(rule.scope.method);
            $("#phase").val(rule.scope.phase);
            $("#errorPage").val(rule.action.fileIdentifier);
            RuleUtils.loadTable(rule.search);
        },

        addRule: function(source) {
            var ruleNameList = [];
            var ruleIndex = parseInt(PlatformUtils.getTrimmedValue("ruleIndex"));
            for (var index = 0; index < rules.length; index++) {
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
                Validations.inList($("#actionType"), actions);
                Validations.inList($("#format"), formats);
                Validations.lengthInRange($("#uri"), 1, 1024, false);
            } catch (e) {
                PlatformUtils.showError(e.source, e.message);
                return;
            }

            var rule = {};
            rule.ruleId = RuleUtils.getRuleId(rules);
            let action = "EDIT";
            if (rule.ruleId == null) {
                action = "ADD";
            }

            rule.ruleName = PlatformUtils.getTrimmedValue("ruleName");
            rule.content = editor.getValue().trim();
            rule.format = PlatformUtils.getTrimmedValue("format");
            rule.message = PlatformUtils.getTrimmedValue("ruleMessage");
            rule.priority = PlatformUtils.getTrimmedValue("rulePriority");
            rule.scope = {
                uri: PlatformUtils.getTrimmedValue("uri"),
                phase: "REQUEST",
                method: PlatformUtils.getTrimmedValue("method")
            };
            rule.action = RuleUtils.getRuleAction();

            App.save('POST',
                source,
                "/v1/stack/" + App.currentStack() + "/adc", {
                referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:VALIDATION",
                configuration: JSON.stringify(rule),
                action: action
            },
            "NORMAL_ACTION",
            null,
            ValidationRules.init);
        },

        edit: function(id) {
            var ruleIndex = parseInt(id);
            if (!rules[ruleIndex]) {
                return;
            }
            ValidationRules.showAddRuleModal(ruleIndex);
        },

        showDeleteModal: function(ruleId, ruleName) {
            $("#deleteValidationName").text(ruleName);
            $("#deleteValidationId").val(ruleId);
            $('#deleteValidationModal').modal('show');
        },

        delete: function(source) {
            var ruleId = PlatformUtils.getTrimmedValue("deleteValidationId");
            App.save('POST', source, "/v1/stack/" + App.currentStack() + "/adc", {
                referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:VALIDATION",
                configuration: ruleId,
                action: "DELETE"
            },
            "MODAL_ACTION",
            "deleteValidationModal",
            ValidationRules.init);
        }
    };
})();

$(document).ready(function() {
    App.fetchPlan(ValidationRules.init);
});

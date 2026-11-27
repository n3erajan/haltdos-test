var TamperRules = (function() {
    var rules = [];
    var actions = ["DROP", "RECORD", "BYPASSED", "TMP_BLACKLIST", "REDIRECT", "SEND_CAPTCHA", "SEND_CRYPTO_CHALLENGE", "SEND_RESPONSE", "SEND_RESPONSE_WITHOUT_CODE", "SET_RESPONSE_CODE", "TARPIT", "NO_ACTION", "SKIP_LEARNING", "EMPTY_RESPONSE", "TERMINATE_CONNECTION", "BLOCK_USER_SESSION"];

    var onExtractChange = function () {
        var extractFrom = PlatformUtils.getTrimmedValue("extractFrom");
        if (extractFrom === "HTML_HEAD" || extractFrom === "HTML_FOOTER") {
            $("#extractParameter").closest('.form-group').addClass('d-none');
        } else {
            $("#extractParameter").closest('.form-group').removeClass('d-none');
        }
    };

    var onValidationChange = function () {
        var validationFrom = PlatformUtils.getTrimmedValue("validationFrom");
        if (validationFrom === "HTML_HEAD" || validationFrom === "HTML_FOOTER") {
            $("#validationParameter").closest('.form-group').addClass('d-none');
        } else {
            $("#validationParameter").closest('.form-group').removeClass('d-none');
        }
    };

    var reloadTable = function() {
        var rows = "";
        for (var i = 0; i < rules.length; i++) {
            let rule = rules[i];
            var row = '<li class="chat-contact-list-item" id="' + rule.ruleId + '">';
            row += '<a href="javascript:TamperRules.edit(\'' + i + '\');" class="d-flex align-items-center">';
            row += '<div class="chat-contact-info flex-grow-1">';
            row += '<h6 class="chat-contact-info flex-grow-1 mb-1">' + PlatformUtils.htmlEncode(rule.ruleName) + '</h6>'
            row += '<small class="d-block mb-0 text-muted">' + PlatformUtils.htmlEncode(rule.ruleId) + '</small>';
            row += '</div>';
            row += '<div></div>';
            row += '</a>';
            row += '<div class="flex-shrink-0">';
            if (App.showActionsWithMinAccess("READ_WRITE") == true) {
                row += '<a class="fs-4 pt-2 bx bx-trash cursor-pointer d-inline-block align-middle text-primary" href="javascript:TamperRules.showDeleteModal(\'' + PlatformUtils.htmlEncode(rule.ruleId) + '\',\'' + PlatformUtils.htmlEncode(rule.ruleName) + '\')"></a>';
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
            PlatformUtils.initPageTable();
            App.showContentWithAppAndFeatureAccess();
            $("#extractFrom").change(onExtractChange);
            $("#validationFrom").change(onValidationChange);
            App.load("/v1/stack/" + App.currentStack() + "/adc", {
                referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:TAMPER"
            }, function(settings) {
                rules = settings.rules;
                PlatformUtils.updatePageAction(true, rules, 0, 1, rules.length);
                reloadTable();
                App.load("/v1/stack/" + App.currentStack() + "/contents", {
                    referenceId: App.currentListenerId(),
                    type: 'ERROR_PAGE'
                }, function(conf) {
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
            }
            let rule = CommonUtils.clone(rules[ruleIndex]);
            if (rule == null || rule == undefined) {
                $("#ruleIndex").val(-1);
                $(".rule").removeClass("event-active");
                rule = {
                    "ruleIndex": -1,
                    "ruleName": "",
                    "priority": 0,
                    "message": "",
                    "action": {
                        "action": "RECORD",
                        "fileIdentifier": "",
                        "responseCode": "",
                        "parameter": ""
                    },
                    "tamper": "ENCRYPT",
                    "extraction": {
                        "uri": "",
                        "method" : "NONE",
                        "location": "BODY_VAR",
                        "parameter": ""
                    },
                    "validation": {
                        "uri": "",
                        "method" : "NONE",
                        "location": "BODY_VAR",
                        "parameter": ""
                    },

                };
            } else {
                $("#ruleIndex").val(ruleIndex);
                $(".rule").removeClass("event-active");
                $("#" + rule.ruleId).addClass("event-active");
            }

            PlatformUtils.hideError();
            $("#ruleName").val(rule.ruleName);
            $("#ruleMessage").val(rule.message);
            $("#rulePriority").val(rule.priority);
            $("#actionType").val(rule.action.action).change();
            $("#tamperAction").val(rule.tamper).change();
            $("#actionParameter").val(RuleUtils.getActionParam(rule.action));
            $("#errorPage").val(rule.action.fileIdentifier);
            $("#extractUri").val(rule.extraction.uri);
            $("#extractMethod").val(rule.extraction.method);
            $("#extractFrom").val(rule.extraction.location);
            $("#extractParameter").val(rule.extraction.parameter);

            $("#validationUri").val(rule.validation.uri);
            $("#validationMethod").val(rule.validation.method);
            $("#validationFrom").val(rule.validation.location);
            $("#validationParameter").val(rule.validation.parameter);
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
            rule.priority = PlatformUtils.getTrimmedValue("rulePriority");
            rule.tamper = PlatformUtils.getTrimmedValue("tamperAction");
            rule.extraction = {
                "uri": PlatformUtils.getTrimmedValue("extractUri"),
                "method": PlatformUtils.getTrimmedValue("extractMethod"),
                "location": PlatformUtils.getTrimmedValue("extractFrom"),
                "parameter": PlatformUtils.getTrimmedValue("extractParameter"),
            };

            rule.validation = {
                "uri": PlatformUtils.getTrimmedValue("validationUri"),
                "method": PlatformUtils.getTrimmedValue("validationMethod"),
                "location": PlatformUtils.getTrimmedValue("validationFrom"),
                "parameter": PlatformUtils.getTrimmedValue("validationParameter"),
            };

            rule.action = RuleUtils.getRuleAction();

            App.save('POST',
                source,
                "/v1/stack/" + App.currentStack() + "/adc", {
                    referenceId: "LISTENER:" + App.currentListenerId() +":PROFILES:" + App.currentProfile() + ":RULES:TAMPER",
                    configuration: JSON.stringify(rule),
                    action: action,
                },
                "NORMAL_ACTION",
                null,
                TamperRules.init);
        },
        edit: function(id) {
            var ruleIndex = parseInt(id);
            if (rules[ruleIndex] === null || rules[ruleIndex] === undefined) {
                return;
            }

            TamperRules.showAddRuleModal(ruleIndex);
        },
        showDeleteModal: function(TemperId,TemperName) {
            $("#deleteTamperId").val(TemperId);
            $("#deleteTamperName").text(TemperName);
            $('#deleteTamperModal').modal('show');
        },
        delete: function(source) {
            var ruleId = PlatformUtils.getTrimmedValue("deleteTamperId");
            App.save('POST',
                source,
                "/v1/stack/" + App.currentStack() + "/adc", {
                    referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:TAMPER",
                    configuration: ruleId,
                    action: "DELETE",
                },
                "MODAL_ACTION",
                "deleteTamperModal",
                TamperRules.init);
        }
    }
})();

$(document).ready(function() {
    TamperRules.init();
});

var CorrelationRules = (function() {
    var rules = [];
    var rule = {};
    var actions = ["DROP", "RECORD", "BYPASSED", "TMP_BLACKLIST", "REDIRECT", "SEND_CAPTCHA", "SEND_CRYPTO_CHALLENGE", "SEND_RESPONSE", "SEND_RESPONSE_WITHOUT_CODE", "SET_RESPONSE_CODE", "TARPIT", "NO_ACTION", "SKIP_LEARNING", "EMPTY_RESPONSE", "TERMINATE_CONNECTION", "BLOCK_USER_SESSION"];

    var appendDefinedRules = function(rules) {
        for (var ruleType in rules) {
            if (ruleType != "FIREWALL" && ruleType != "RESPONSE") {
                continue;
            }

            if (rules[ruleType].rules.length == 0) {
                continue;
            }

            $('#correlationRuleId').append('<optgroup label="' + ruleType + " RULES" + '">');
            for (var j = 0; j < rules[ruleType].rules.length; j++) {
                var rule = rules[ruleType].rules[j];
                $('#correlationRuleId').append($('<option>', {
                    value: rule.ruleId,
                    text: rule.ruleId
                }));
            }

            $('#correlationRuleId').append('</optgroup>');
        }
    }

    var appendInternalRules = function(rules) {
        for (var i = 0; i < rules.length; i++) {
            var rule = rules[i];
            var text = rule.ruleName;
            $('#correlationRuleId').append($('<option>', {
                value: rules[i].ruleId,
                text: rules[i].ruleId + " : " + text
            }));
        }
    }

    var reloadTable = function() {
        var rows = "";
        for (var i = 0; i < rules.length; i++) {
            let rule = rules[i];
            var row = '<li class="chat-contact-list-item" id="' + rule.ruleId + '">';
            row += '<a href="javascript:CorrelationRules.edit(\'' + i + '\');" class="d-flex align-items-center">';
            row += '<div class="chat-contact-info flex-grow-1">';
            row += '<h6 class="chat-contact-info flex-grow-1 mb-1">' + PlatformUtils.htmlEncode(rule.ruleName) + '</h6>'
            row += '<small class="d-block mb-0 text-muted">' + PlatformUtils.htmlEncode(rule.ruleId) + '</small>';
            row += '</div>';
            row += '<div></div>';
            row += '</a>';
            row += '<div class="flex-shrink-0">';
            if (App.showActionsWithMinAccess("READ_WRITE") == true) {
                row += '<a class="fs-4 pt-2 bx bx-trash cursor-pointer d-inline-block align-middle text-primary" href="javascript:CorrelationRules.showDeleteModal(\'' + PlatformUtils.htmlEncode(rule.ruleId) + '\',\'' + PlatformUtils.htmlEncode(rule.ruleName) + '\')"></a>';
            }

            row += '</div></li><hr />';
            rows += row;
        }

        $("#itemList").html("");
        $("#itemList").html(rows);
    };

    var reloadConditionTable = function() {
        var rows = "";
        var count = 1;
        for (var ruleId in rule["rules"]) {
            rows += '<tr>';
            rows += '<td class="text-truncate">' + count++ + '</td>';
            rows += '<td class="text-truncate">' + ruleId + '</td>';
            rows += '<td class="text-truncate">' + rule["rules"][ruleId] + '</td>';
            rows += '<td class="text-truncate actions">'
            rows += '<div class="d-flex flex-grow-1">';
            rows += '<a class="table-anchor" title="Delete" href="javascript:CorrelationRules.deleteCondition(\'' +
                PlatformUtils.htmlEncode(ruleId) +
                '\');"><i class="bx bx-trash text-dark"></i></a>'
            rows += '</div>';
            rows += '</td>'
            rows += '</tr>';
        }

        $('#correlationRuleId').val('').trigger('change');
        $("#ruleMatch").val("true");
        $("#ruleConditionTable tbody").html("");
        $("#ruleConditionTable tbody").html(rows);
    };

    return {
        init: function() {
            RuleUtils.init(false, false, actions);
            $(".evaluationPhase").hide();
            PlatformUtils.initPageTable();
            App.showContentWithAppAndFeatureAccess();
            $("#correlationRuleId").html("");
            $('#correlationRuleId').select2({
                placeholder: 'Select a Rule',
                maximumSelectionLength: 1
            });

            App.load("/v1/stack/" + App.currentStack() + "/adc", {
                referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES"
            },
            function(settings) {
                appendDefinedRules(settings.modules);
                rules = settings.modules.CORRELATION.rules;
                PlatformUtils.updatePageAction(true, rules, 0, 1, rules.length);
                if (rules == undefined) {
                    rules = [];
                }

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

            var filter = {
                STATUS: "PROD",
                RULE_TYPE: ["FIREWALL", "RESPONSE"],
                PROFILE: App.currentProfile(),
                ZONE: App.currentListenerId()
            };

            App.load("/v1/stack/" + App.currentStack() + "/adc/rules", {
                filter: JSON.stringify(filter)
            },
            function(conf) {
                appendInternalRules(conf)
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
            rule = CommonUtils.clone(rules[ruleIndex]);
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
                        "action": "RECORD",
                        "fileIdentifier": "",
                        "responseCode": "",
                        "parameter": ""
                    },
                    "rules": {},
                };
            } else {
                $("#ruleIndex").val(ruleIndex);
                $(".rule").removeClass("event-active");
                $("#" + rule.ruleId).addClass("event-active");
            }

            $("#ruleName").val(rule.ruleName);
            $("#ruleMessage").val(rule.message);
            $("#rulePriority").val(rule.priority);
            $("#uri").val(rule.scope.uri);
            $("#method").val(rule.scope.method);
            $("#actionType").val(rule.action.action).change();
            $("#actionParameter").val(RuleUtils.getActionParam(rule.action));
            $("#errorPage").val(rule.action.fileIdentifier);
            reloadConditionTable();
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
                Validations.inList($("#actionType"), actions);
                if ($.isEmptyObject(rule["rules"]) == true || Object.keys(rule["rules"]).length < 2) {
                    throw {
                        source: $("#addRuleCondtion"),
                        message: "Add atleast two rule conditions"
                    }
                }
            } catch (e) {
                PlatformUtils.showError(e.source, e.message);
                return;
            }

            rule.ruleId = RuleUtils.getRuleId(rules);
            let action = "EDIT";
            if (rule.ruleId == null) {
                action = "ADD";
            }

            rule.ruleName = PlatformUtils.getTrimmedValue("ruleName");
            rule.message = PlatformUtils.getTrimmedValue("ruleMessage");
            rule.priority = PlatformUtils.getTrimmedValue("rulePriority");
            rule.scope = {};
            rule.scope.uri = PlatformUtils.getTrimmedValue("uri");
            rule.scope.method = PlatformUtils.getTrimmedValue("method");
            rule.action = RuleUtils.getRuleAction();

            App.save('POST',
                source,
                "/v1/stack/" + App.currentStack() + "/adc", {
                    referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:CORRELATION",
                    configuration: JSON.stringify(rule),
                    action: action,
                },
                "NORMAL_ACTION",
                null,
                CorrelationRules.init);
        },
        addRuleCondition: function() {
            try {
                Validations.number($("#correlationRuleId"));
                Validations.inList($("#ruleMatch"), ["true", "false"]);
            } catch (e) {
                PlatformUtils.showError(e.source, e.message);
                return;
            }

            var ruleId = PlatformUtils.getTrimmedValue("correlationRuleId");
            var ruleMatch = PlatformUtils.getTrimmedValue("ruleMatch");
            rule["rules"][ruleId] = ruleMatch;
            reloadConditionTable();
        },
        edit: function(id) {
            var ruleIndex = parseInt(id);
            if (!rules[ruleIndex]) {
                return;
            }

            CorrelationRules.showAddRuleModal(ruleIndex);
        },
        deleteCondition: function(ruleId) {
            if (rule["rules"][ruleId] != undefined) {
                delete rule["rules"][ruleId];
                reloadConditionTable();
            }
        },
        showDeleteModal: function(CorId,CorName) {
            $("#deleteCorrelationId").val(CorId);
             $("#deleteCorrelationName").text(CorName);
            $('#deleteCorrelationModal').modal('show');
        },
        delete: function(source) {
            var ruleId = PlatformUtils.getTrimmedValue("deleteCorrelationId");
            App.save('POST',
                source,
                "/v1/stack/" + App.currentStack() + "/adc", {
                    referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:CORRELATION",
                    configuration: ruleId,
                    action: "DELETE",
                },
                "MODAL_ACTION",
                "deleteCorrelationModal",
                CorrelationRules.init);
        }
    }
})();

$(document).ready(function() {
    CorrelationRules.init();
});

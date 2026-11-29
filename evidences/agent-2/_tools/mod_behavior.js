var BehaviorRules = (function() {
    var rules = [];
    var validations = [];
    var actions = ["DROP", "RECORD", "BYPASSED", "TMP_BLACKLIST", "REDIRECT", "SEND_CAPTCHA", "SEND_CRYPTO_CHALLENGE", "SEND_RESPONSE", "SEND_RESPONSE_WITHOUT_CODE", "SET_RESPONSE_CODE", "TARPIT", "NO_ACTION", "SKIP_LEARNING", "EMPTY_RESPONSE", "TERMINATE_CONNECTION", "BLOCK_USER_SESSION"];
    var validationTypeList = ["PATTERN_EXISTS", "PATTERN_NOT_EXISTS", "MIN_VALUE", "MAX_VALUE", "MIN_LENGTH" ,"MAX_LENGTH", "EQUALS", "NOT_EQUALS", "LESS_THAN", "GREATER_THAN"];

    var reloadTable = function() {
        var rows = "";
        for (var i = 0; i < rules.length; i++) {
            let rule = rules[i];
            var row = '<li class="chat-contact-list-item" id="' + rule.ruleId + '">';
            row += '<a href="javascript:BehaviorRules.edit(\'' + i + '\');" class="d-flex align-items-center">';
            row += '<div class="chat-contact-info flex-grow-1">';
            row += '<h6 class="chat-contact-info flex-grow-1 mb-1">' + PlatformUtils.htmlEncode(rule.ruleName) + '</h6>'
            row += '<small class="d-block mb-0 text-muted">' + PlatformUtils.htmlEncode(rule.ruleId) + '</small>';
            row += '</div>';
            row += '<div></div>';
            row += '</a>';
            row += '<div class="flex-shrink-0">';
            if (App.showActionsWithMinAccess("READ_WRITE") == true) {
                row += '<a class="fs-4 pt-2 bx bx-trash cursor-pointer d-inline-block align-middle text-primary" href="javascript:BehaviorRules.showDeleteModal(\'' + PlatformUtils.htmlEncode(rule.ruleId) + '\',\'' + PlatformUtils.htmlEncode(rule.ruleName) + '\')"></a>';
            }

            row += '</div></li><hr />';
            rows += row;
        }

        $("#itemList").html("");
        $("#itemList").html(rows);
    };

    var reloadValidationTable = function () {
        var rows = "";
        for (var i = 0; i < validations.length; i++) {
            var validation = validations[i];
            rows += '<tr>';
            rows += '<td class="text-truncate text-wrap text-break w-60">' + PlatformUtils.htmlEncode(validation.variable) + '</td>';
            rows += '<td class="text-truncate">' + PlatformUtils.htmlEncode(validation.condition.replace(/_/g, ' ')) + '</td>';
            rows += '<td class="text-truncate text-wrap text-break w-60">' + PlatformUtils.htmlEncode(validation.value) + '</td>';
            rows += '<td class="text-truncate actions">';
            if (App.showActionsWithMinAccess("READ_WRITE") == true) {
                rows += '<div class="d-flex flex-grow-1">';
                rows += '<a class="table-anchor" title="Delete" href="javascript:BehaviorRules.deleteValidation(\'' + PlatformUtils.htmlEncode(i) + '\');"><i class="bx bx-trash text-dark"></i></a>';
                rows += '</div>';
            } else {
                rows += '--';
            }

            rows += '</td>';
            rows += '</tr>';
        }

        $("#validationTable tbody").html("");
        $("#validationTable tbody").html(rows);
    }

    var onValidationChange = function () {
        var validation = PlatformUtils.getTrimmedValue("validation");
        if (validation === "EXISTS" || validation === "NOT_EXISTS") {
            $("#value").prop("disabled", true);
        } else {
            $("#value").prop("disabled", false);
        }
    }

    return {
        init: function() {
            RuleUtils.init(false, false, actions);
            PlatformUtils.initPageTable();
            App.showContentWithAppAndFeatureAccess();
            $("#validation").change(onValidationChange);
            App.load("/v1/stack/" + App.currentStack() + "/adc", {
                referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:BEHAVIOR"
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
        showCriteria: function() {
            $("#criteriaDiv").removeClass("d-none");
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
            if (rule == null || rule == undefined) {
                $("#ruleIndex").val(-1);
                $(".rule").removeClass("event-active");
                $("#delete").removeClass("d-inline-block");
                $("#delete").addClass("d-none");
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
                    "validations": [],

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
            $("#actionParameter").val(RuleUtils.getActionParam(rule.action));
            $("#errorPage").val(rule.action.fileIdentifier);
            $("#variable").val('');
            $("#validation").val('MAX_VALUE');
            $("#value").val('');

            validations = rule.validations;
            reloadValidationTable();
        },
        addValidation: function() {
            var validation = {};
            validation.variable = PlatformUtils.getTrimmedValue("variable");
            validation.condition = PlatformUtils.getTrimmedValue("condition");
            validation.location = "VARIABLE";
            validation.value = PlatformUtils.getTrimmedValue("value");

            try {
                Validations.matchPrefix($("#variable"), RuleUtils.getVariablePrefixes() , false, "Invalid Variable");
                Validations.inList($("#condition"), validationTypeList, false);
                if (validation.condition !== "PATTERN_EXISTS" &&  validation.condition !== "PATTERN_NOT_EXISTS") {
                    Validations.notEmpty($("#value"));
                    if (validation.condition !== "EQUALS" && validation.condition !== "NOT_EQUALS" ) {
                        Validations.number($("#value"));
                    }
                }

                var filterList = validations.filter(function (value) {
                    return value.variable === validation.variable && value.condition === validation.condition
                    &&  value.value === validation.value;
                });

                if (filterList.length > 0) {
                    throw {
                        source: $("#variable"),
                        message: "Already Exists"
                    }
                }

                Validations.lengthInRange($("#value"), 0, 4096, true);
            } catch (e) {
                PlatformUtils.showError(e.source, e.message);
                return;
            }

            validations.push(validation);
            reloadValidationTable();
            $("#variable").val('');
            $('#condition option:eq(0)').prop('selected', true);
            $("#value").val('');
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
            rule.validations = validations;
            if (rule.validations.length < 1) {
                PlatformUtils.showValidationError("validationTable", "You need a minimum of 1 condition in a Rule", 2000);
                return;
            }

            rule.action = RuleUtils.getRuleAction();

            App.save('POST',
                source,
                "/v1/stack/" + App.currentStack() + "/adc", {
                    referenceId: "LISTENER:" + App.currentListenerId() +":PROFILES:" + App.currentProfile() + ":RULES:BEHAVIOR",
                    configuration: JSON.stringify(rule),
                    action: action,
                },
                "NORMAL_ACTION",
                null,
                BehaviorRules.init);
        },
        edit: function(id) {
            var ruleIndex = parseInt(id);
            if (rules[ruleIndex] === null || rules[ruleIndex] === undefined) {
                return;
            }

            BehaviorRules.showAddRuleModal(ruleIndex);
        },
        deleteValidation: function(index) {
            if (validations[index] == null || validations[index] == undefined) {
                return;
            }

            validations.splice(index, 1);
            reloadValidationTable();
        },
        showDeleteModal: function(BehId,BehName) {
            $("#deleteBehaviorId").val(BehId);
            $("#deleteBehaviorName").text(BehName);
            $('#deleteBehaviorModal').modal('show');
        },
        delete: function(source) {
            var ruleId = PlatformUtils.getTrimmedValue("deleteBehaviorId");
            App.save('POST',
                source,
                "/v1/stack/" + App.currentStack() + "/adc", {
                    referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:BEHAVIOR",
                    configuration: ruleId,
                    action: "DELETE",
                },
                "MODAL_ACTION",
                "deleteBehaviorModal",
                BehaviorRules.init);
        }
    }
})();

$(document).ready(function() {
    BehaviorRules.init();
});

var FormRules = (function() {
    var rules = [];
    var actions = ["NO_ACTION", "DROP", "RECORD", "BYPASSED", "REDIRECT", "SEND_RESPONSE", "SEND_RESPONSE_WITHOUT_CODE", "SET_RESPONSE_CODE", "SEND_CAPTCHA", "SEND_CRYPTO_CHALLENGE", "TARPIT", "TMP_BLACKLIST", "SKIP_LEARNING", "TERMINATE_CONNECTION", "BLOCK_USER_SESSION"];
    var currentRule = "";

    var reloadTable = function() {
        var rows = "";
        for (var i = 0; i < rules.length; i++) {
            let rule = rules[i];
            var row = '<li class="chat-contact-list-item" id="' + rule.ruleId + '">';
            row += '<a href="javascript:FormRules.edit(\'' + i + '\');" class="d-flex align-items-center">';
            row += '<div class="chat-contact-info flex-grow-1">';
            row += '<h6 class="chat-contact-info flex-grow-1 mb-1">' + PlatformUtils.htmlEncode(rule.ruleName) + '</h6>'
            row += '<small class="d-block mb-0 text-muted">' + PlatformUtils.htmlEncode(rule.ruleId) + '</small>';
            row += '</div>';
            row += '<div></div>';
            row += '</a>';
            row += '<div class="flex-shrink-0">';
            if (App.showActionsWithMinAccess("READ_WRITE") == true) {
                row += '<a class="fs-4 pt-2 bx bx-trash cursor-pointer d-inline-block align-middle text-primary" href="javascript:FormRules.showDeleteModal(\'' + PlatformUtils.htmlEncode(rule.ruleId) + '\',\'' + PlatformUtils.htmlEncode(rule.ruleName) + '\')"></a>';
            }

            row += '</div></li><hr />';
            rows += row;
        }

        $("#itemList").html("");
        $("#itemList").html(rows);
    };

    var reloadRequestValidationTable = function() {
        var requests = currentRule.request;
        var rows = "";
        var keys = Object.keys(requests);
        for (var i = 0; i < keys.length; i++) {
            if (requests[keys[i]] == null) {
                continue;
            }

            rows += '<tr>';
            rows += '<td class="text-truncate">' + PlatformUtils.htmlEncode(keys[i].replace(/_/g, " ")) + '</td>';
            rows += '<td class="text-truncate">' + PlatformUtils.htmlEncode(requests[keys[i]]) + '</td>';
            rows += '<td class="text-truncate actions">';
            if (App.showActionsWithMinAccess("READ_WRITE") == true) {
                rows += '<div class="d-flex flex-grow-1">';
                rows += '<a class="table-anchor" title="Delete" href="javascript:FormRules.removeReqValidations(\'' + keys[i] + '\');"><i class="bx bx-trash text-dark"></i></a>';
                rows += '</div>';
            } else {
                rows += '--';
            }

            rows += '</td>'
            rows += '</tr>';
        }

        $("#reqValidationTable tbody").html("");
        $("#reqValidationTable tbody").html(rows);

        $('#requestValidationType').val('');
        $('#reqValue').val('');
    }

    var reloadValidationsTable = function() {
        var validations = currentRule.fields;
        var rows = "";
        for (var i = 0; i < validations.length; i++) {
            rows += '<tr>';
            rows += '<td class="text-truncate text-wrap text-break w-60">' + PlatformUtils.htmlEncode(validations[i].field) + '</td>';
            rows += '<td class="text-truncate">' + PlatformUtils.htmlEncode(Object.keys(validations[i].validations)[0].replace(/_/g, " ")) + '</td>';
            rows += '<td class="text-truncate text-wrap text-break w-60">' + PlatformUtils.htmlEncode(Object.values(validations[i].validations)) + '</td>';
            rows += '<td class="text-truncate actions">';
             if (App.showActionsWithMinAccess("READ_WRITE") == true) {
                rows += '<div class="d-flex flex-grow-1">';
                rows += '<a class="table-anchor" title="Delete" href="javascript:FormRules.removeValidations(\'' + i + '\');"><i class="bx bx-trash text-dark"></i></a>';
                rows += '</div>';
            } else {
                rows += '--';
            }

            rows += '</td>'
            rows += '</tr>';
        }

        $("#validationTable tbody").html("");
        $("#validationTable tbody").html(rows);

        $('#field').val('');
        $('#fieldValue').val('');
        $('#allowedFileExt').val('');
        $('#allowedFileExt').html("");
        $("#fieldTypeValue").val('');
        $("#immutableValue").val('');
        $("#fieldValidationType").val('');
    };

    var addValidations = function(init) {
        if (init != true) {
            try {
                var validation = {};
                var validations = {};
                Validations.notEmpty($("#field"));
                Validations.lengthInRange($("#field"), 1, 1024, false);
                Validations.validateStringByRegexCaseInsensitive($("#field"), PlatformUtils.getTrimmedValue("field"), '^[A-Za-z0-9\\-\\_\\.\\s]*$');

                var values = ["FIELD_TYPE", "MIN_VALUE", "MAX_VALUE", "MIN_FILE_SIZE", "MAX_FILE_SIZE", "FILE_EXTENSION", "MIN_LENGTH", "MAX_LENGTH", "PATTERN_EXISTS"];
                Validations.inList($("#fieldValidationType"), values, false);
                Validations.listSizeFromData($("#field"), PlatformUtils.getTrimmedValue("fieldValidationType"), 1, null);

                var key = $("#fieldValidationType");
                var val = "";
                if (key.val() == "FIELD_TYPE") {
                    var values = ["INTEGER", "STRING", "DECIMAL_POINTS", "SPAM", "URL", "URL_OR_IP_ADDRESS", "PATH", "IP_ADDRESS", "NOT_HTML", "FILE", "XML", "JSON", "EMAIL", "PHONE_NUMBER", "CREDIT_CARD", "AADHAR_NUMBER", "SOCIAL_SECURITY_NUMBER"];
                    Validations.inList($("#fieldTypeValue"), values, false);
                    val = PlatformUtils.getTrimmedValue("fieldTypeValue");
                } else if (key.val() == "PATTERN_EXISTS") {
                    val = PlatformUtils.getTrimmedValue("fieldValue");
                } else if (key.val() == "FILE_EXTENSION") {
                    Validations.fileExt($("#allowedFileExt"), false);
                    val = PlatformUtils.getTrimmedValue("allowedFileExt");
                } else if (key.val() == "MIN_LENGTH" || key.val() == "MAX_LENGTH") {
                    Validations.number($("#fieldValue"), false);
                    val = PlatformUtils.getTrimmedValue("fieldValue");
                } else if (key.val() == "MIN_VALUE" || key.val() == "MAX_VALUE") {
                    Validations.decimalWithNegative($("#fieldValue"), false);
                    val = PlatformUtils.getTrimmedValue("fieldValue");
                } else {
                    Validations.number($("#fieldValue"), false);
                    val = PlatformUtils.getTrimmedValue("fieldValue");
                }

                var list = currentRule.fields;
                for (var i = 0; i < list.length; i++) {
                    if (currentRule.fields.length != 0) {
                        if (list[i].field == PlatformUtils.getTrimmedValue("field") && list[i].validations.hasOwnProperty(key.val()) == true) {
                            throw {
                                source: $("#fieldValidationType"),
                                message: 'Duplicate ' + key.val() + ' Specified'
                            }
                        }

                        switch (key.val()) {
                            case "MIN_VALUE": {
                                if (list[i].validations.hasOwnProperty("MAX_VALUE") == true) {
                                    Validations.decimalInRangeWithNegative($("#fieldValue"), null, list[i].validations.MAX_VALUE, false);
                                }

                                break;
                            }
                            case "MAX_VALUE": {
                                if (list[i].validations.hasOwnProperty("MIN_VALUE") == true) {
                                    Validations.decimalInRangeWithNegative($("#fieldValue"), list[i].validations.MIN_VALUE, null, false);
                                }

                                break;
                            }
                            case "MIN_FILE_SIZE": {
                                if (list[i].validations.hasOwnProperty("MAX_FILE_SIZE") == true) {
                                    Validations.numberInRange($("#fieldValue"), null, list[i].validations.MAX_FILE_SIZE, false);
                                }

                                break;
                            }
                            case "MAX_FILE_SIZE": {
                                if (list[i].validations.hasOwnProperty("MIN_FILE_SIZE") == true) {
                                    Validations.numberInRange($("#fieldValue"), list[i].validations.MIN_FILE_SIZE, null, false);
                                }

                                break;
                            }
                            case "MIN_LENGTH": {
                                if (list[i].validations.hasOwnProperty("MAX_LENGTH") == true) {
                                    Validations.numberInRange($("#fieldValue"), null, list[i].validations.MAX_LENGTH, false);
                                }

                                break;
                            }
                            case "MAX_LENGTH": {
                                if (list[i].validations.hasOwnProperty("MIN_LENGTH") == true) {
                                    Validations.numberInRange($("#fieldValue"), list[i].validations.MIN_LENGTH, null, false);
                                }

                                break;
                            }
                        }
                    }
                }

            } catch (e) {
                PlatformUtils.showError(e.source, e.message);
                return false;
            }

            validations[PlatformUtils.getTrimmedValue("fieldValidationType")] = val;
            validation.field = PlatformUtils.getTrimmedValue("field");
            validation.validations = validations;
            currentRule.fields.push(validation);
        }

        reloadValidationsTable();
    };

    var loadForm = function() {
        $("#uri").val(currentRule.scope.uri);
        $("#method").val(currentRule.scope.method);
        $("#ruleName").val(currentRule.ruleName);
        $("#rulePriority").val(currentRule.priority);
        $("#ruleMessage").val(currentRule.message);

        reloadValidationsTable();
        reloadRequestValidationTable();
    };

    return {
        init: function() {
            RuleUtils.init(false, false, actions);
            $(".evaluationPhase").hide();
            PlatformUtils.initPageTable();
            App.showContentWithAppAndFeatureAccess();
            PlatformUtils.initSelect2("allowedFileExt", "File Extension", true, true);
            PlatformUtils.loadListInSelect2("allowedFileExt", PlatformUtils.getTrimmedValue("allowedFileExt"), true);
            $('#addFormRuleModal').on('hidden.bs.modal', function() {
                currentRule = "";
                $("#fields").collapse('hide');
            });

            $("#allowedFileExt").trigger("change");
            App.load("/v1/stack/" + App.currentStack() + "/adc", {
                referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:FORM"
            }, function(settings) {
                rules = settings.rules;
                PlatformUtils.updatePageAction(true, rules, 0, 1, rules.length);
                reloadTable();
                App.load("/v1/stack/" + App.currentStack() + "/contents", {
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
            }
            currentRule = CommonUtils.clone(rules[ruleIndex]);
            if (currentRule == null) {
                $("#ruleIndex").val(-1);
                $(".rule").removeClass("event-active");
                currentRule = {
                    "id": -1,
                    "ruleName": "",
                    "message": "",
                    "priority": 0,
                    "uri": "",
                    "scope": {
                        "uri": "",
                        "method": "GET"
                    },
                    "action": {
                        "action": "RECORD",
                        "fileIdentifier": "",
                        "responseCode": "",
                        "parameter": ""
                    },
                    "domain": '',
                    "fields": [],
                    "request": {}
                };
            } else {
                $("#ruleIndex").val(ruleIndex);
                $(".rule").removeClass("event-active");
                $("#" + currentRule.ruleId).addClass("event-active");
            }

            loadForm();
            $("#noFieldsError").hide();
            $("#fieldTypeValueDiv").show();
            $("#fieldValueDiv").hide();
            $("#fieldFileValueDiv").hide();
            $("#actionType").val(currentRule.action.action).change();
            $("#errorPage").val(currentRule.action.fileIdentifier);
            $("#actionParameter").val(RuleUtils.getActionParam(currentRule.action));
            $("#fieldValidationType").on('change', function() {
                if ($(this).val() == "FIELD_TYPE") {
                    $("#fieldTypeValueDiv").show();
                    $("#fieldValueDiv").hide();
                    $("#fieldFileValueDiv").hide();
                } else if ($(this).val() == "FILE_EXTENSION") {
                    $("#fieldTypeValueDiv").hide();
                    $("#fieldValueDiv").hide();
                    $("#fieldFileValueDiv").show();
                } else if ($(this).val() == "MIN_FILE_SIZE" || $(this).val() == "MAX_FILE_SIZE") {
                    $("#fieldTypeValueDiv").hide();
                    $("#fieldFileValueDiv").hide();
                    $("#fileValueUnitDiv").show();
                    $("#fieldValueDiv").show();
                } else {
                    $("#fieldTypeValueDiv").hide();
                    $("#fieldValueDiv").hide();
                    $("#fieldFileValueDiv").hide();
                    $("#fileValueUnitDiv").hide();
                    $("#fieldValueDiv").show();
                }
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
                Validations.numberInRange($("#rulePriority"), 0, 2147483647);
                Validations.lengthInRange($("#uri"), 1, 1024, false);
                Validations.inList($("#method"), ["NONE", "GET", "HEAD", "POST", "PUT", "DELETE", "OPTIONS" ,"PATCH"]);
            } catch (e) {
                PlatformUtils.showError(e.source, e.message);
                return;
            }

            if (currentRule.fields.length < 1 && $.isEmptyObject(currentRule.request) == true) {
                PlatformUtils.showValidationError("requestValidationTableSeparator", "You need a minimum of 1 condition in a Rule", 2000);
                return;
            }

            var ruleIndex = PlatformUtils.getTrimmedValue("ruleIndex");
            var action = "EDIT";
            if (ruleIndex == undefined || ruleIndex == null || ruleIndex === "" || ruleIndex == -1) {
                action = "ADD";
            }

            currentRule.scope.uri = PlatformUtils.getTrimmedValue("uri");
            currentRule.scope.method = PlatformUtils.getTrimmedValue("method");
            currentRule.ruleName = PlatformUtils.getTrimmedValue("ruleName");
            currentRule.message = PlatformUtils.getTrimmedValue("ruleMessage");
            currentRule.priority = PlatformUtils.getTrimmedValue("rulePriority");
            currentRule.enabled = true;
            currentRule.action = RuleUtils.getRuleAction();

            App.save('POST',
                source,
                "/v1/stack/" + App.currentStack() + "/adc", {
                    referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:FORM",
                    configuration: JSON.stringify(currentRule),
                    action: action,
                },
                "NORMAL_ACTION",
                null,
                FormRules.init);
        },
        edit: function(id) {
            var ruleIndex = parseInt(id);
            if (rules[ruleIndex] === null || rules[ruleIndex] === undefined) {
                return;
            }

            FormRules.showAddRuleModal(ruleIndex);
        },
        addReqValidations: function() {
            try {
                Validations.numberInRange($("#reqValue"), 1, 100000);
            } catch (e) {
                PlatformUtils.showError(e.source, e.message);
                return false;
            }

            currentRule.request[PlatformUtils.getTrimmedValue("requestValidationType")] = PlatformUtils.getTrimmedValue("reqValue");
            reloadRequestValidationTable();
        },
        removeReqValidations: function(source) {
            delete currentRule.request[source];
            reloadRequestValidationTable();
        },
        addValidations: function() {
            addValidations(false);
        },
        removeValidations: function(source) {
            currentRule.fields.splice(source, 1);
            reloadValidationsTable();
        },
        showDeleteModal: function(FormId, FormName) {
            $("#deleteFormName").text(FormName);
            $("#deleteFormId").val(FormId);
            $('#deleteFormModal').modal('show');
        },
        delete: function(source) {
            var ruleId = PlatformUtils.getTrimmedValue("deleteFormId");
            App.save('POST',
                source,
                "/v1/stack/" + App.currentStack() + "/adc", {
                    referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:FORM",
                    configuration: ruleId,
                    action: "DELETE",
                },
                "MODAL_ACTION",
                "deleteFormModal",
                FormRules.init);
        }
    }
})();

$(document).ready(function() {
    FormRules.init();
});

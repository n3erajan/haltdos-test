var RuleUtils = (function() {
    var criteriaList = [];
    var showPhase = false;
    var supportedLocations = [];
    var supportedActions = [];
    var streamSupportLocation = ["COUNTRY", "SRC_IP", "DST_PORT"];
    var rulesMap = {
        "VARIABLE": ["VARIABLE", "METHOD", "SCHEME", "COUNTRY", "URL", "HEADER_VAR", "HEADER_VAL", "HEADERS", "COOKIE_VAR", "COOKIE_VAL", "COOKIES", "BODY_VAR", "BODY_VAL", "BODY", "ARGS_VAR", "ARGS_VAL", "ARGS", "CLIENT_BROWSER", "CLIENT_OS", "CLIENT_DEVICE"],
        "ERROR": [],
        "CAPTURE": ["SRC_IP", "METHOD", "SCHEME", "COUNTRY", "VARIABLE", "URL", "HEADER_VAR", "HEADER_VAL", "HEADERS", "COOKIE_VAR", "COOKIE_VAL", "COOKIES", "BODY_VAR", "BODY_VAL", "BODY", "ARGS_VAR", "ARGS_VAL", "ARGS", "DST_PORT", "CLIENT_BROWSER", "CLIENT_OS", "CLIENT_DEVICE"],
        "FORWARDER": ["SRC_IP", "METHOD", "SCHEME", "COUNTRY", "VARIABLE", "URL", "HEADER_VAR", "HEADER_VAL", "HEADERS", "COOKIE_VAR", "COOKIE_VAL", "COOKIES", "BODY_VAR", "BODY_VAL", "BODY", "ARGS_VAR", "ARGS_VAL", "ARGS", "DST_PORT", "CLIENT_BROWSER", "CLIENT_OS", "CLIENT_DEVICE"],
        "HEADER": ["URL", "SCHEME", "COUNTRY", "HEADER_VAR", "HEADER_VAL", "HEADERS", "COOKIE_VAR", "COOKIE_VAL", "COOKIES", "BODY_VAR", "BODY_VAL", "BODY", "ARGS_VAR", "ARGS_VAL", "ARGS", "VARIABLE", "SRC_IP", "CLIENT_BROWSER", "CLIENT_OS", "CLIENT_DEVICE"],
        "UPSTREAM": ["SRC_IP", "METHOD", "SCHEME", "COUNTRY", "VARIABLE", "URL", "HEADER_VAR", "HEADER_VAL", "HEADERS", "COOKIE_VAR", "COOKIE_VAL", "COOKIES", "BODY_VAR", "BODY_VAL", "BODY", "ARGS_VAR", "ARGS_VAL", "ARGS", "DST_PORT", "CLIENT_BROWSER", "CLIENT_OS", "CLIENT_DEVICE"],
        "REDIRECTION": ["SRC_IP", "SCHEME", "VARIABLE", "COUNTRY", "URL", "HEADER_VAR", "HEADER_VAL", "HEADERS", "DST_PORT", "COOKIE_VAR", "COOKIE_VAL", "COOKIES", "BODY_VAR", "BODY_VAL", "BODY", "ARGS_VAR", "ARGS_VAL", "ARGS", "CLIENT_BROWSER", "CLIENT_OS", "CLIENT_DEVICE"],
        "CORRELATION": [],
        "FIREWALL": ["VARIABLE", "URL", "HEADER_VAR", "HEADER_VAL", "HEADERS", "COOKIE_VAR", "COOKIE_VAL", "COOKIES", "BODY_VAR", "BODY_VAL", "BODY", "ARGS_VAR", "ARGS_VAL", "ARGS"],
        "TRANSFORM": ["BODY_VAR", "BODY_VAL", "VARIABLE", "BODY", "ARGS_VAR", "ARGS_VAL",  "URL"],
        "FORM": [],
        "BEHAVIOR": [],
        "TAMPER": [],
        "LEARNING": [],
        "LIMIT": ["SRC_IP", "SCHEME", "COUNTRY", "URL", "VARIABLE", "HEADER_VAR", "HEADER_VAL", "HEADERS", "COOKIE_VAR", "COOKIE_VAL", "COOKIES", "BODY_VAR", "BODY_VAL", "BODY", "ARGS_VAR", "ARGS_VAL", "ARGS", "CLIENT_BROWSER", "CLIENT_OS", "CLIENT_DEVICE"],
        "LOG": ["ALL", "HEADERS", "COOKIES", "BODY", "ARGS"],
        "RESPONSE": ["URL", "SCHEME", "VARIABLE", "COUNTRY", "HEADER_VAR", "HEADER_VAL", "HEADERS", "COOKIE_VAR", "COOKIE_VAL", "COOKIES", "BODY_VAR", "BODY_VAL", "BODY", "ARGS_VAR", "ARGS_VAL", "ARGS", "CLIENT_BROWSER", "CLIENT_OS", "CLIENT_DEVICE"],
        "SCRIPT": [],
        "DECEPTION": [],
        "DEFACEMENT": [],
        "WHITELIST": ["URL", "HEADER_VAR", "HEADER_VAL", "HEADERS", "HEADER_VAL_STRING", "COOKIE_VAR", "COOKIE_VAL", "COOKIES", "COOKIE_VAL_STRING", "BODY_VAR", "BODY_VAL", "BODY", "BODY_VAL_STRING", "ARGS_VAR", "ARGS_VAL", "ARGS", "ARGS_VAL_STRING"]
    };

    var actionMap = {
        "DROP": "Drop & Record Request",
        "RECORD": "Record Request",
        "REDIRECT": "Redirect",
        "BYPASSED": "Bypass Request",
        "TERMINATE_CONNECTION": "Terminate Connection",
        "SKIP_LEARNING": "Skip Learning",
        "TMP_BLACKLIST": "Temporary Blacklist Src IP",
        "SEND_CAPTCHA": "Send Captcha Challenge",
        "SEND_CRYPTO_CHALLENGE": "Send Crypto Challenge",
        "SEND_RESPONSE": "Send Response with Status Code",
        "SEND_RESPONSE_WITHOUT_CODE": "Send Custom Response",
        "SET_RESPONSE_CODE": "Change Response Code",
        "TARPIT": "Tarpit Src IP",
        "ADD_HEADER": "Add Header",
        "OVERWRITE_HEADER": "Modify Header",
        "REMOVE_HEADER": "Remove Header",
        "ADD_COOKIE": "Add Cookie",
        "OVERWRITE_COOKIE": "Modify Cookie",
        "REMOVE_COOKIE": "Remove Cookie",
        "EMBED_FINGERPRINT": "Embed Fingerprint",
        "REPLACE": "Replace Content",
        "REPLACE_ALL": "Replace Content (Recursive)",
        "EMPTY_RESPONSE": "Send Empty Response",
        "BLOCK_USER_SESSION": "Block User Session",
        "NO_ACTION": "No Action",
        "SEND_RESPONSE_FROM_CACHE": " Send Response from Cache "
    };

    var conditionMap = {
        "NONE": { "param": false, "name": "None" },
        "IP_PREFIX": { "param": true, "name": "IP Prefix" },
        "PATTERN_EXISTS": { "param": true, "name": "Pattern Exists" },
        "PATTERN_NOT_EXISTS": { "param": true, "name": "Pattern does not Exists" },
        "VARIABLE_EXPRESSION": { "param": true, "name": "Variable Expression" },
        "MIN_VALUE": { "param": true, "name": "Minimum Value" },
        "MAX_VALUE": { "param": true, "name": "Maximum Value" },
        "MIN_LENGTH": { "param": true, "name": "Minimum Length" },
        "MAX_LENGTH": { "param": true, "name": "Maximum Length" },
        "MIN_FILE_SIZE": { "param": true, "name": "Minimum File Size" },
        "MAX_FILE_SIZE": { "param": true, "name": "Maximum File Size" },
        "FILE_EXTENSION": { "param": true, "name": "File Extension" },
        "MIN_REQ_SIZE": { "param": true, "name": "Minimum Request Size" },
        "MAX_REQ_SIZE": { "param": true, "name": "Maximum Request Size" },
        "MIN_HEADERS": { "param": true, "name": "Minimum Headers" },
        "MAX_HEADERS": { "param": true, "name": "Maximum Headers" },
        "MAX_HEADER_LENGTH": { "param": true, "name": "Maximum Header Length" },
        "MAX_HEADER_VALUE_LENGTH": { "param": true, "name": "Maximum Header Value Length" },
        "MIN_BODY_LENGTH": { "param": true, "name": "Minimum Body Length" },
        "MAX_BODY_LENGTH": { "param": true, "name": "Maximum Body Length" },
        "IMMUTABLE": { "param": false, "name": "Immutable" },
        "FIELD_TYPE": { "param": false, "name": "Field Type" },
        "EQUALS": { "param": true, "name": "Equals" },
        "NOT_EQUALS": { "param": true, "name": "Not Equals" },
        "LESS_THAN": { "param": true, "name": "Less Than" },
        "LESS_THAN_EQUAL": { "param": true, "name": "Less Than Equals" },
        "GREATER_THAN": { "param": true, "name": "Greater Than" },
        "GREATER_THAN_EQUAL": { "param": true, "name": "Greater Than Equals" }
    };

    var locationMap = {
        "ALL": {
            "name": "All",
            "param": "NOT_REQUIRED",
            "phases": ["REQUEST"],
            "conditions": ["NONE", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS", "EQUALS", "NOT_EQUALS"]
        },
        "CLIENT_BROWSER": {
            "name": "Client Browser",
            "param": "NOT_REQUIRED",
            "phases": ["REQUEST"],
            "conditions": ["NONE", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS", "EQUALS", "NOT_EQUALS"]
        },
        "CLIENT_OS": {
            "name": "Client OS",
            "param": "NOT_REQUIRED",
            "phases": ["REQUEST"],
            "conditions": ["NONE", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS", "EQUALS", "NOT_EQUALS"]
        },
        "CLIENT_DEVICE": {
            "name": "Client Device",
            "param": "NOT_REQUIRED",
            "phases": ["REQUEST"],
            "conditions": ["NONE", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS", "EQUALS", "NOT_EQUALS"]
        },
        "ARGS": {
            "name": "Arguments",
            "param": "NOT_REQUIRED",
            "phases": ["REQUEST"],
            "conditions": ["NONE", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS", "MIN_LENGTH", "MAX_LENGTH", "EQUALS", "NOT_EQUALS"]
        },
        "ARGS_VAL": {
            "name": "Argument Value",
            "param": "OPTIONAL",
            "phases": ["REQUEST"],
            "conditions": ["NONE", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS", "VARIABLE_EXPRESSION", "MIN_LENGTH", "MAX_LENGTH", "EQUALS", "NOT_EQUALS", "LESS_THAN", "LESS_THAN_EQUAL", "GREATER_THAN", "GREATER_THAN_EQUAL"]
        },
        "ARGS_VAL_STRING": {
            "name": "Specific Argument Value Data",
            "param": "REQUIRED",
            "phases": ["REQUEST"],
            "conditions": ["NONE", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS", "VARIABLE_EXPRESSION", "MIN_LENGTH", "MAX_LENGTH", "EQUALS", "NOT_EQUALS"]
        },
        "ARGS_VAR": {
            "name": "Argument Name",
            "param": "OPTIONAL",
            "phases": ["REQUEST"],
            "conditions": ["NONE", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS", "VARIABLE_EXPRESSION", "MIN_LENGTH", "MAX_LENGTH", "EQUALS", "NOT_EQUALS"]
        },
        "BODY": {
            "name": "Body",
            "param": "NOT_REQUIRED",
            "phases": ["REQUEST", "RESPONSE"],
            "conditions": ["NONE", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS", "MIN_LENGTH", "MAX_LENGTH", "EQUALS", "NOT_EQUALS"]
        },
        "BODY_VAL": {
            "name": "Body Argument Value",
            "param": "OPTIONAL",
            "phases": ["REQUEST"],
            "conditions": ["NONE", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS", "VARIABLE_EXPRESSION", "MIN_LENGTH", "MAX_LENGTH", "EQUALS", "NOT_EQUALS", "LESS_THAN", "LESS_THAN_EQUAL", "GREATER_THAN", "GREATER_THAN_EQUAL"]
        },
        "BODY_VAL_STRING": {
            "name": "Specific Body Value Data",
            "param": "REQUIRED",
            "phases": ["REQUEST"],
            "conditions": ["NONE", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS", "VARIABLE_EXPRESSION", "MIN_LENGTH", "MAX_LENGTH", "EQUALS", "NOT_EQUALS"]
        },
        "BODY_VAR": {
            "name": "Body Argument Name",
            "param": "OPTIONAL",
            "phases": ["REQUEST"],
            "conditions": ["NONE", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS", "VARIABLE_EXPRESSION", "MIN_LENGTH", "MAX_LENGTH", "EQUALS", "NOT_EQUALS"]
        },
        "COOKIES": {
            "name": "Cookies",
            "param": "NOT_REQUIRED",
            "phases": ["REQUEST", "RESPONSE"],
            "conditions": ["NONE", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS", "MIN_LENGTH", "MAX_LENGTH", "EQUALS", "NOT_EQUALS"]
        },
        "COOKIE_VAL": {
            "name": "Cookie Value",
            "param": "OPTIONAL",
            "phases": ["REQUEST", "RESPONSE"],
            "conditions": ["NONE", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS", "VARIABLE_EXPRESSION", "MIN_LENGTH", "MAX_LENGTH", "EQUALS", "NOT_EQUALS", "LESS_THAN", "LESS_THAN_EQUAL", "GREATER_THAN", "GREATER_THAN_EQUAL"]
        },
        "COOKIE_VAL_STRING": {
            "name": "Specific Cookie Value Data",
            "param": "REQUIRED",
            "phases": ["REQUEST", "RESPONSE"],
            "conditions": ["NONE", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS", "VARIABLE_EXPRESSION", "MIN_LENGTH", "MAX_LENGTH", "EQUALS", "NOT_EQUALS"]
        },
        "COOKIE_VAR": {
            "name": "Cookie Name",
            "param": "OPTIONAL",
            "phases": ["REQUEST", "RESPONSE"],
            "conditions": ["NONE", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS", "VARIABLE_EXPRESSION", "MIN_LENGTH", "MAX_LENGTH", "EQUALS", "NOT_EQUALS"]
        },
        "COUNTRY": {
            "name": "Country",
            "param": "NOT_REQUIRED",
            "phases": ["REQUEST"],
            "conditions": ["EQUALS", "NOT_EQUALS", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS"]
        },
        "DST_IP": {
            "name": "Destination IP",
            "param": "NOT_REQUIRED",
            "phases": ["REQUEST"],
            "conditions": ["IP_PREFIX"]
        },
        "DST_PORT": {
            "name": "Destination Port",
            "param": "NOT_REQUIRED",
            "phases": ["REQUEST"],
            "conditions": ["EQUALS", "NOT_EQUALS", "LESS_THAN", "LESS_THAN_EQUAL", "GREATER_THAN", "GREATER_THAN_EQUAL", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS"]
        },
        "HEADERS": {
            "name": "Headers",
            "param": "NOT_REQUIRED",
            "phases": ["REQUEST", "RESPONSE"],
            "conditions": ["NONE", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS", "MIN_LENGTH", "MAX_LENGTH", "EQUALS", "NOT_EQUALS"]
        },
        "HEADER_VAL": {
            "name": "Header Value",
            "param": "OPTIONAL",
            "phases": ["REQUEST", "RESPONSE"],
            "conditions": ["NONE", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS", "VARIABLE_EXPRESSION", "MIN_LENGTH", "MAX_LENGTH", "EQUALS", "NOT_EQUALS", "LESS_THAN", "LESS_THAN_EQUAL", "GREATER_THAN", "GREATER_THAN_EQUAL"]
        },
        "HEADER_VAL_STRING": {
            "name": "Specific Header Value Data",
            "param": "REQUIRED",
            "phases": ["REQUEST", "RESPONSE"],
            "conditions": ["NONE", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS", "VARIABLE_EXPRESSION", "MIN_LENGTH", "MAX_LENGTH", "EQUALS", "NOT_EQUALS"]
        },
        "HEADER_VAR": {
            "name": "Header Name",
            "param": "OPTIONAL",
            "phases": ["REQUEST", "RESPONSE"],
            "conditions": ["NONE", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS", "VARIABLE_EXPRESSION", "MIN_LENGTH", "MAX_LENGTH", "EQUALS", "NOT_EQUALS"]
        },
        "HTTP_VERSION": {
            "name": "Http Version",
            "param": "NOT_REQUIRED",
            "phases": ["REQUEST"],
            "conditions": ["EQUALS", "NOT_EQUALS", "LESS_THAN", "LESS_THAN_EQUAL", "GREATER_THAN", "GREATER_THAN_EQUAL", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS"]
        },
        "METHOD": {
            "name": "Http Method",
            "param": "NOT_REQUIRED",
            "phases": ["REQUEST"],
            "conditions": ["EQUALS", "NOT_EQUALS", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS"]
        },
        "NONE": {
            "name": "None",
            "param": "NOT_REQUIRED",
            "phases": ["REQUEST", "RESPONSE"],
            "conditions": ["NONE"]
        },
        "RESPONSE_CODE": {
            "name": "Response Code",
            "param": "REQUIRED",
            "phases": ["RESPONSE"],
            "conditions": ["EQUALS", "NOT_EQUALS", "LESS_THAN", "LESS_THAN_EQUAL", "GREATER_THAN", "GREATER_THAN_EQUAL", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS"]
        },
        "SCHEME": {
            "name": "Http Scheme",
            "param": "NOT_REQUIRED",
            "phases": ["REQUEST"],
            "conditions": ["EQUALS", "NOT_EQUALS"]
        },
        "SRC_IP": {
            "name": "Source IP",
            "param": "NOT_REQUIRED",
            "phases": ["REQUEST", "RESPONSE"],
            "conditions": ["IP_PREFIX"]
        },
        "SRC_PORT": {
            "name": "Source Port",
            "param": "NOT_REQUIRED",
            "phases": ["REQUEST"],
            "conditions": ["EQUALS", "NOT_EQUALS", "LESS_THAN", "LESS_THAN_EQUAL", "GREATER_THAN", "GREATER_THAN_EQUAL", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS"]
        },
        "URL": {
            "name": "URL",
            "param": "NOT_REQUIRED",
            "phases": ["REQUEST"],
            "conditions": ["NONE", "EQUALS", "NOT_EQUALS", "PATTERN_EXISTS", "PATTERN_NOT_EXISTS", "FILE_EXTENSION"]
        },
        "VARIABLE": {
            "name": "Variable",
            "param": "REQUIRED",
            "phases": ["REQUEST", "RESPONSE"],
            "conditions": ["PATTERN_EXISTS", "PATTERN_NOT_EXISTS", "VARIABLE_EXPRESSION", "MIN_VALUE", "MAX_VALUE", "MIN_LENGTH", "MAX_LENGTH", "EQUALS", "NOT_EQUALS", "LESS_THAN", "LESS_THAN_EQUAL", "GREATER_THAN", "GREATER_THAN_EQUAL"]
        }
    };

    var onFilterTypeChange = function() {
        let action = PlatformUtils.getTrimmedValue("filter");
        if (action == "GENERIC") {
            $("#find").val("");
            $("#replace").val("");
            $(".responseFilterSearch").show()
            $(".responseFilterReplace").show()
        } else {
            $(".responseFilterSearch").hide()
            $(".responseFilterReplace").hide()
        }
    };

    var onActionTypeChange = function() {
        $(".errorFile").hide();
        $(".actionParam").hide();
        $(".responseFilterType").hide();
        let action = PlatformUtils.getTrimmedValue("actionType");
        switch (action) {
            case "DROP": {
                $(".errorFile").show();
                break;
            }
            case "REDIRECT": {
                $("#actionParameterLabel").html("Redirection URL");
                $("#actionParameter").val("/");
                $(".actionParam").show();
                break;
            }
            case "SEND_RESPONSE_WITHOUT_CODE": {
                $(".errorFile").show();
                $(".responseFilterType").hide();
                $(".responseFilterSearch").hide();
                $(".responseFilterReplace").hide();
                break;
            }
            case "SET_RESPONSE_CODE": {
                $("#actionParameterLabel").html("Response Code");
                $("#actionParameter").val("200");
                $(".actionParam").show();
                break;
            }
            case "SEND_RESPONSE": {
                $("#actionParameterLabel").html("Response Code");
                $("#actionParameter").val("200");
                $(".errorFile").show();
                $(".actionParam").show();
                break;
            }
            case "TMP_BLACKLIST":
            case "SEND_CAPTCHA":
            case "SEND_CRYPTO_CHALLENGE":
            case "TARPIT":
            case "EMPTY_RESPONSE": {
                $(".responseFilterType").hide();
                $(".responseFilterSearch").hide();
                $(".responseFilterReplace").hide();
                break;
            }
            case "REPLACE": {
                $(".errorFile").hide();
                $(".actionParam").hide();
                $(".responseFilterType").show();
                onFilterTypeChange();
                break;
            }
            case "REPLACE_ALL": {
                $(".errorFile").hide();
                $(".actionParam").hide();
                $(".responseFilterType").show();
                onFilterTypeChange();
                break;
            }
            case "EMBED_FINGERPRINT":
            default: {
                $(".responseFilterType").hide();
                $(".responseFilterSearch").hide();
                $(".responseFilterReplace").hide();
                $(".errorFile").hide();
                $(".actionParam").hide();
            }
        }
    };

    return {
        init: function(phase, weights, actions, ruleName) {
            let stackAppMap = App.getStackAppMap()[App.currentApp()];
            let module = window.location.search.split("submodule=");
            if (module && module.length > 1) {
                ruleName = module[1].toUpperCase();
            }

            showPhase = phase;
            supportedLocations = rulesMap[ruleName];
            if (actions) {
                supportedActions = actions;
                $("#actionType").html("");
                for (let i = 0; i < actions.length; i++) {
                    $("#actionType").append("<option value='" + PlatformUtils.htmlEncode(actions[i]) + "'>" + PlatformUtils.htmlEncode(actionMap[actions[i]]) + "</option>");
                }
            }

            if (showPhase) {
                $(".criteriaPhase").show();
            } else {
                $(".criteriaPhase").hide();
            }

            $('#criteriaParameter').keyup(function() {
                let location = PlatformUtils.getTrimmedValue("criteriaLocation");
                if (location === "HEADER_VAR" || location === "HEADER_VAL") {
                    $(this).val($(this).val().toLowerCase());
                }
            });

            $("#actionType").change(onActionTypeChange);
            $("#filter").change(onFilterTypeChange);
            $("#criteriaPhase").change(function() {
                $("#criteriaLocation").html("");
                for (let i = 0; i < supportedLocations.length; i++) {
                    let key = supportedLocations[i];
                    if (key == "VARIABLE" && (stackAppMap.features.WAF === null || stackAppMap.features.WAF === undefined || stackAppMap.features.WAF.enabled === false)) {
                        continue;
                    }

                    if (locationMap[key].phases.includes(this.value)) {
                        $("#criteriaLocation").append("<option value='" + PlatformUtils.htmlEncode(key) + "'>" + PlatformUtils.htmlEncode(locationMap[key].name) + "</option>");
                    }
                }

                $("#criteriaLocation").trigger("change");
            });

            $("#criteriaPhase").val("REQUEST").change();
            $("#criteriaCondition").change(function() {
                let condition = PlatformUtils.getTrimmedValue("criteriaCondition");
                $("#criteriaValue").val("");
                $("#criteriaValue").prop("disabled", !conditionMap[condition].param);
            });

            $("#criteriaLocation").change(function() {
                let location = PlatformUtils.getTrimmedValue("criteriaLocation");
                $(".criteriaParameter").addClass("d-none");
                $(".criteriaVariable").addClass("d-none");
                if (location == "VARIABLE") {
                    $(".criteriaVariable").removeClass("d-none");
                } else {
                    $(".criteriaParameter").removeClass("d-none");
                }

                $("#criteriaValue").val("");
                $("#criteriaParameter").val("");
                if (locationMap[location].param == "NOT_REQUIRED") {
                    $("#criteriaParameter").prop("disabled", true);
                } else {
                    $("#criteriaParameter").prop("disabled", false);
                }

                $("#criteriaCondition").html("");
                for (let i = 0; i < locationMap[this.value].conditions.length; i++) {
                    let key = locationMap[this.value].conditions[i];
                    if (ruleName == "LOG" && (key == "MIN_LENGTH" || key == "MAX_LENGTH")) {
                        continue;
                    }
                    $("#criteriaCondition").append("<option value='" + PlatformUtils.htmlEncode(key) + "'>" + PlatformUtils.htmlEncode(conditionMap[key].name) + "</option>");
                }

                if (PlatformUtils.getTrimmedValue("criteriaLocation") == "NONE") {
                    $("#criteriaCondition").val("NONE").change();
                    $("#criteriaCondition").prop("disabled", true);
                    $("#criteriaValue").prop("disabled", true);
                } else {
                    $("#criteriaCondition").prop("disabled", false);
                    $("#criteriaValue").prop("disabled", !conditionMap[PlatformUtils.getTrimmedValue("criteriaCondition")].param);
                }
            });

            $("#actionType").trigger("change");
            $("#filter").trigger("change");
            $("#criteriaLocation").trigger("change");
        },
        getConditionMap: function() {
            return conditionMap;
        },
        getLocationMap: function() {
            return locationMap;
        },
        getRuleId: function(rules) {
            let ruleIndex = PlatformUtils.getTrimmedValue("ruleIndex");
            if (ruleIndex == undefined || ruleIndex == null || ruleIndex === "" || parseInt(ruleIndex) == -1) {
                return null;
            } else {
                return rules[ruleIndex].ruleId;
            }
        },
        showCriteria: function(index) {
            let criteria = null;
            if (index) {
                criteria = criteriaList[index];
            }

            if (criteria) {
                $("#criteriaIndex").val(index);
            } else {
                $("#criteriaIndex").val("");
                criteria = {
                    "phase": "REQUEST",
                    "parameter": "",
                    "value": "",
                    "condition": locationMap[supportedLocations[0]].conditions[0],
                    "location": supportedLocations[0]
                };
            }

            $("#criteriaPhase").val(criteria.phase).change();
            $("#criteriaLocation").val(criteria.location).change();
            if (criteria.location == "VARIABLE") {
                $("#criteriaVariable").val(criteria.parameter);
            } else {
                $("#criteriaParameter").val(criteria.parameter);
            }

            $("#criteriaCondition").val(criteria.condition).change();
            $("#criteriaValue").val(criteria.value);
            $("#criteriaDiv").removeClass("d-none");
        },
        hideCriteria: function() {
            $("#criteriaDiv").addClass("d-none");
        },
        addCriteria: function() {
            let location = PlatformUtils.getTrimmedValue("criteriaLocation");
            try {
                Validations.inList($("#criteriaPhase"), ["REQUEST", "RESPONSE"]);
                Validations.inList($("#criteriaCondition"), Object.keys(conditionMap));
                Validations.inList($("#criteriaLocation"), Object.keys(locationMap));
                if (locationMap[location].param == "REQUIRED") {
                    Validations.lengthInRangeFromData($("#criteriaParameter"), PlatformUtils.getTrimmedValue("criteriaParameter"), 0, 4096, false);
                } else if (locationMap[location].param == "OPTIONAL") {
                    Validations.lengthInRangeFromData($("#criteriaParameter"), PlatformUtils.getTrimmedValue("criteriaParameter"), 0, 4096, true);
                }

                Validations.lengthInRangeFromData($("#criteriaValue"), PlatformUtils.getTrimmedValue("criteriaValue"), 0, 4096, true);
                if (locationMap[PlatformUtils.getTrimmedValue("criteriaLocation")].param == "REQUIRED") {
                    if (PlatformUtils.getTrimmedValue("criteriaLocation") == "VARIABLE") {
                        Validations.matchPrefix($("#criteriaVariable"), RuleUtils.getVariablePrefixes(), false, "Invalid Variable");
                    } else {
                        Validations.notEmpty($("#criteriaParameter"));
                    }
                }

                if (conditionMap[PlatformUtils.getTrimmedValue("criteriaCondition")].param == true) {
                    Validations.notEmpty($("#criteriaValue"));
                }
            } catch (e) {
                PlatformUtils.showError(e.source, e.message);
                return;
            }

            let criteria = {};
            criteria.phase = PlatformUtils.getTrimmedValue("criteriaPhase");
            criteria.value = PlatformUtils.getTrimmedValue("criteriaValue");
            criteria.location = location;
            if (criteria.location == "VARIABLE") {
                criteria.parameter = PlatformUtils.getTrimmedValue("criteriaVariable");
            } else {
                criteria.parameter = PlatformUtils.getTrimmedValue("criteriaParameter");
            }

            criteria.condition = PlatformUtils.getTrimmedValue("criteriaCondition");
            let index = PlatformUtils.getTrimmedValue("criteriaIndex");
            if (index) {
                criteriaList[index] = criteria;
            } else {
                criteriaList.push(criteria);
            }

            $("#criteriaDiv").addClass("d-none");
            RuleUtils.loadTable(criteriaList)
        },
        editCriteria: function(index) {
            let criteria = criteriaList[index];
            if (criteria == null || criteria == undefined) {
                return;
            }

            RuleUtils.showCriteria(index);
        },
        getCriteriaList: function() {
            return criteriaList;
        },
        deleteCriteria: function(index) {
            criteriaList.splice(index, 1);
            RuleUtils.loadTable(criteriaList)
        },
        getRuleAction: function() {
            let action = {
                'action': PlatformUtils.getTrimmedValue("actionType"),
                'parameter': '',
                'responseCode': '',
                'fileIdentifier': ''
            };

            if (PlatformUtils.getTrimmedValue("actionType") == "SET_RESPONSE_CODE" || PlatformUtils.getTrimmedValue("actionType") == "SEND_RESPONSE") {
                action.responseCode = PlatformUtils.getTrimmedValue("actionParameter");
            }
            else {
                action.parameter = PlatformUtils.getTrimmedValue("actionParameter");
            }

            if (PlatformUtils.getTrimmedValue("errorPage") !== null && PlatformUtils.getTrimmedValue("errorPage") !== undefined) {
                action.fileIdentifier = PlatformUtils.getTrimmedValue("errorPage");
            }

            return action;
        },
        getActionParam: function(action) {
            if (action.action == "SET_RESPONSE_CODE" || action.action == "SEND_RESPONSE") {
                return action.responseCode;
            }
            else {
                return action.parameter;
            }
        },
        loadTable: function(criteria) {
            criteriaList = criteria;
            if (criteriaList == null || criteriaList == undefined) {
                return;
            }

            let rows = "";
            for (let i = 0; i < criteriaList.length; i++) {
                let criteria = criteriaList[i];
                rows += '<tr>';
                rows += '<td class="text-truncate">' + PlatformUtils.htmlEncode(locationMap[criteria.location].name) + '</td>';
                rows += '<td class="text-truncate text-wrap text-break w-60">' + PlatformUtils.htmlEncode(criteria.parameter) + '</td>';
                rows += '<td class="text-truncate">' + PlatformUtils.htmlEncode(conditionMap[criteria.condition].name) + '</td>';
                rows += '<td class="text-truncate text-wrap text-break w-60">' + PlatformUtils.htmlEncode(criteria.value) + '</td>';
                rows += '<td class="text-truncate actions">'
                rows += '<div class="d-flex flex-grow-1">';
                rows += '<a class="table-anchor" title="Edit" href="javascript:RuleUtils.editCriteria(\'' + i + '\');"><i class="bx bx-pencil text-dark"></i></a>'
                rows += '<a class="table-anchor" title="Delete" href="javascript:RuleUtils.deleteCriteria(\'' + PlatformUtils.htmlEncode(i) + '\');"><i class="bx bx-trash text-dark"></i></a>'
                rows += '</div>';
                rows += '</td>'
                rows += '</tr>';
            }

            $("#criteriaTable tbody").html("");
            $("#criteriaTable tbody").html(rows);
            $("#criteriaTable").show();
        },
        validateAction: function() {
            Validations.inList($("#actionType"), supportedActions, false);
            let action = PlatformUtils.getTrimmedValue("actionType");
            switch (action) {
                case "SEND_RESPONSE": {
                    Validations.notEmpty($("#actionParameter"));
                    Validations.responseCode($("#actionParameter"));
                    Validations.notEmpty($("#errorPage"));

                    break;
                }
                case "REPLACE":
                case "REPLACE_ALL": {
                    Validations.inList($("#filter"), ["HTTP_TO_HTTPS", "CREDIT_CARD", "SSN", "AADHAR", "GENERIC"]);
                    if (PlatformUtils.getTrimmedValue("filter") == "GENERIC") {
                        Validations.lengthInRange($("#find"), 1, 1024);
                        Validations.lengthInRange($("#replace"), 1, 1024);
                    }

                    break;
                }
                case "SEND_RESPONSE_WITHOUT_CODE": {
                    Validations.notEmpty($("#errorPage"));

                    break;
                }
                default: {
                    break;
                }
            }
        },
        getVariablePrefixes: function() {
            return ["hd.var.txn.", "hd.var.sess.", "hd.var.global.", "hd.core.", "hd.req.", "hd.server.", "hd.resp.", "hd.client."];
        }
    }
})();

$(document).ready(function() {
});

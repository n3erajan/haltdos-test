var LimitRules = (function() {
    var rules = [];
    var tcpActions = ["DROP", "RECORD", "BYPASSED", "TMP_BLACKLIST", "TARPIT", "TERMINATE_CONNECTION"];
    var httpActions = ["DROP", "RECORD", "BYPASSED", "TMP_BLACKLIST", "TARPIT", "TERMINATE_CONNECTION", "SEND_CAPTCHA", "SEND_CRYPTO_CHALLENGE", "REDIRECT", "BLOCK_USER_SESSION"];
    var tcpLimitType = ["SRC_IP", "DST_IP", "SRC_PORT", "DST_PORT", "COUNTRY", "VARIABLE"];
    var httpLimitType = ["SRC_IP", "DST_IP", "SRC_PORT", "DST_PORT", "COUNTRY", "VARIABLE", "USER_AGENT", "URL", "HTTP_REFERER", "HTTP_METHOD", "FAILED_HTTP_REQUEST", "HTTP_4XX_RESPONSE", "HTTP_5XX_RESPONSE", "USER_ID", "DEVICE_ID"];
    var limits = {};

    var reloadTable = function() {
        var rows = "";
        for (var i = 0; i < rules.length; i++) {
            var rule = rules[i];
            var row = '<li class="chat-contact-list-item" id="' + rule.ruleId + '">';
            row += '<a href="javascript:LimitRules.edit(\'' + i + '\');" class="d-flex align-items-center">';
            row += '<div class="chat-contact-info flex-grow-1">';
            row += '<h6 class="chat-contact-info flex-grow-1 mb-1">' + PlatformUtils.htmlEncode(rule.ruleName) + '</h6>'
            row += '<small class="d-block mb-0 text-muted">' + PlatformUtils.htmlEncode(rule.ruleId) + '</small>';
            row += '</div>';
            row += '<div></div>';
            row += '</a>';
            row += '<div class="flex-shrink-0">';
            if (App.showActionsWithMinAccess("READ_WRITE") == true) {
                row += '<a class="fs-4 pt-2 bx bx-trash cursor-pointer d-inline-block align-middle text-primary" href="javascript:LimitRules.showDeleteModal(\'' + PlatformUtils.htmlEncode(rule.ruleId) + '\',\'' + PlatformUtils.htmlEncode(rule.ruleName) + '\')"></a>';
            }

            row += '</div></li><hr />';
            rows += row;
        }

        $("#itemList").html("");
        $("#itemList").html(rows);
    };

    var reloadLimitTable = function() {
        var rows = "";
        for (var param in limits) {
            rows += '<tr>';
            if (limits[param] === "") {
                rows += '<td class="text-truncate">' + param + '</td>';
            } else {
                rows += '<td class="text-truncate">' + param + " [" + limits[param] + "]" + '</td>';
            }

            rows += '<td class="text-truncate actions">'
            rows += '<div class="d-flex flex-grow-1">';
            rows += '<a class="table-anchor" title="Delete" href="javascript:LimitRules.deleteLimitParameter(\'' + param + '\');"><i class="bx bx-trash text-dark"></i></a>'
            rows += '</div>';
            rows += '</td>'
            rows += '</tr>';
        }

        $("#limitTable tbody").html("");
        $("#limitTable tbody").html(rows);
    };

    return {
        init: function() {
            if (PlatformUtils.getTrimmedValue("isHttp") == "true") {
                RuleUtils.init(true, true, httpActions);
            } else {
                RuleUtils.init(true, true, tcpActions);
            }


            PlatformUtils.initPageTable();
            App.showContentWithAppAndFeatureAccess();
            PlatformUtils.initSelect2("limits", "Limit On", false, false);
            $("#limitParameter").change(function() {
                $(".customVariable").hide();
                $(".customValue").hide();
                if (this.value == "VARIABLE") {
                    $(".customVariable").show();
                } else if (this.value == "SRC_IP" || this.value == "DST_IP") {
                    $(".customValue").show();
                }
            });

            App.load("/v1/stack/" + App.currentStack() + "/adc", {
                referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:LIMIT"
            },
            function(settings) {
                rules = settings.rules;
                PlatformUtils.updatePageAction(true, rules, 0, 1, rules.length);
                if (rules.length == 0) {
                    $("#limitSetup").show();
                    $("#limitConf").hide();
                } else {
                    $("#limitConf").show();
                    $("#limitSetup").hide();
                }

                reloadTable();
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
                $("#criteriaDiv").addClass("d-none");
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
                    "rate": 10,
                    "burst": 20,
                    "duration": 1,
                    "limits" : {"SRC_IP": "32"},
                    "increment": "REQUEST",
                    "conditions": [],
                    "action": {
                        "action": "RECORD",
                        "responseCode": "",
                        "parameter": ""
                    }
                };
            } else {
                $("#ruleIndex").val(ruleIndex);
                $(".rule").removeClass("event-active");
                $("#" + rule.ruleId).addClass("event-active");
            }

            $("#ruleName").val(rule.ruleName);
            $("#ruleMessage").val(rule.message);
            $("#rulePriority").val(rule.priority);
            $("#actionType").val(rule.action.action).trigger("change");
            $("#actionParameter").val(RuleUtils.getActionParam(rule.action));
            $("#rate").val(rule.rate);
            $("#burst").val(rule.burst);
            $("#duration").val(rule.duration);
            $("#increment").val(rule.increment);
            limits = rule.limits;
            reloadLimitTable();
            RuleUtils.loadTable(rule.conditions);
        },
        showLimitParameter: function(parameter, value) {
            $("#limitParameter").val(parameter).change();
            $("#limitValue").val(value);
            $('#addLimitOnModal').modal('show');
        },
        addLimitParameter: function() {
            try {
                if (PlatformUtils.getTrimmedValue("isHttp") == "true") {
                    Validations.inList($("#limitParameter"), httpLimitType);
                } else {
                    Validations.inList($("#limitParameter"), tcpLimitType);
                }

                if (PlatformUtils.getTrimmedValue("limitParameter") == "SRC_IP" || PlatformUtils.getTrimmedValue("limitParameter") == "DST_IP") {
                    Validations.numberInRange($("#limitValue"), 1, 32);
                } else if (PlatformUtils.getTrimmedValue("limitParameter") == "VARIABLE") {
                    Validations.matchPrefix($("#variable"), RuleUtils.getVariablePrefixes(), false, "Invalid Variable");
                }
            } catch (e) {
                PlatformUtils.showError(e.source, e.message);
                return;
            }

            if (PlatformUtils.getTrimmedValue("limitParameter") == "VARIABLE") {
                limits[PlatformUtils.getTrimmedValue("limitParameter")] = PlatformUtils.getTrimmedValue("variable");
            } else  {
                limits[PlatformUtils.getTrimmedValue("limitParameter")] = PlatformUtils.getTrimmedValue("limitValue");
            }

            reloadLimitTable();
            $('#addLimitOnModal').modal('hide');
        },
        deleteLimitParameter: function(parameter) {
            delete limits[parameter];
            reloadLimitTable();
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
                Validations.numberInRange($("#rate"), 1, 100000);
                Validations.numberInRange($("#burst"), 1, 100000);
                Validations.numberInRange($("#burst"), PlatformUtils.getTrimmedValue("rate"));
                Validations.numberInRange($("#duration"), 1, 3600);
                if (PlatformUtils.getTrimmedValue("isHttp") == "true") {
                    Validations.inList($("#actionType"), httpActions);
                } else {
                    Validations.inList($("#actionType"), tcpActions);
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

            rule.increment = PlatformUtils.getTrimmedValue("increment");
            rule.conditions = RuleUtils.getCriteriaList();
            rule.limits = limits;

            if (rule.limits.length < 1) {
                PlatformUtils.showValidationError("limitTable", "You need a minimum of 1 limit parameter", 2000);
                return;
            }

            rule.ruleName = PlatformUtils.getTrimmedValue("ruleName");
            rule.priority = PlatformUtils.getTrimmedValue("rulePriority");
            rule.message = PlatformUtils.getTrimmedValue("ruleMessage");
            rule.rate = PlatformUtils.getTrimmedValue("rate");
            rule.burst = PlatformUtils.getTrimmedValue("burst");
            rule.duration = PlatformUtils.getTrimmedValue("duration");
            rule.action = RuleUtils.getRuleAction();

            App.save('POST',
                source,
                "/v1/stack/" + App.currentStack() + "/adc", {
                    referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:LIMIT",
                    configuration: JSON.stringify(rule),
                    action: action,
                },
                "NORMAL_ACTION",
                null,
                LimitRules.init);
        },
        edit: function(id) {
            var ruleIndex = parseInt(id);
            if (!rules[ruleIndex]) {
                return;
            }

            LimitRules.showAddRuleModal(parseInt(ruleIndex));
        },
        showDeleteModal: function(LimitId,LimitName) {
            $("#deleteLimitName").text(LimitName);
             $("#deleteLimitId").val(LimitId);
            $('#deleteLimitModal').modal('show');
        },
        delete: function(source) {
            var ruleId = PlatformUtils.getTrimmedValue("deleteLimitId");
            App.save('POST',
                source,
                "/v1/stack/" + App.currentStack() + "/adc", {
                    referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:LIMIT",
                    configuration: ruleId,
                    action: "DELETE",
                },
                "MODAL_ACTION",
                "deleteLimitModal",
                LimitRules.init);
        }
    }
})();

$(document).ready(function() {
    App.fetchPlan(LimitRules.init);
});

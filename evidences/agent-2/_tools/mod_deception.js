var DeceptionRules = (function() {
    var rules = [];
    var actions = ["DROP", "RECORD", "TMP_BLACKLIST", "TARPIT", "REDIRECT", "TERMINATE_CONNECTION", "BLOCK_USER_SESSION"];

    var reloadTable = function() {
        var rows = "";
        for (var i = 0; i < rules.length; i++) {
            let rule = rules[i];
            var row = '<li class="chat-contact-list-item" id="' + rule.ruleId + '">';
            row += '<a href="javascript:DeceptionRules.edit(\'' + i + '\');" class="d-flex align-items-center">';
            row += '<div class="chat-contact-info flex-grow-1">';
            row += '<h6 class="chat-contact-info flex-grow-1 mb-1">' + PlatformUtils.htmlEncode(rule.ruleName) + '</h6>'
            row += '<small class="d-block mb-0 text-muted">' + PlatformUtils.htmlEncode(rule.ruleId) + '</small>';
            row += '</div>';
            row += '<div></div>';
            row += '</a>';
            row += '<div class="flex-shrink-0">';
            if (App.showActionsWithMinAccess("READ_WRITE") == true) {
                row += '<a class="fs-4 pt-2 bx bx-trash cursor-pointer d-inline-block align-middle text-primary" href="javascript:DeceptionRules.showDeleteModal(\'' + PlatformUtils.htmlEncode(rule.ruleId) + '\',\'' + PlatformUtils.htmlEncode(rule.ruleName) + '\')"></a>';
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
            $(".evaluationPhase").hide();
            PlatformUtils.initPageTable();
            $("#decoyMethod").change(function() {
                $(".decoyFields").hide();
                if (this.value === "POST") {
                    PlatformUtils.loadListInSelect2("fields", [], true);
                    $(".decoyFields").show();
                }
            });

            
            App.showContentWithAppAndFeatureAccess();
            PlatformUtils.initSelect2("fields", "Form Fields", true, true);
            App.load("/v1/stack/" + App.currentStack() + "/adc", {
                referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:DECEPTION"
            }, function(settings) {
                rules = settings.rules;
                PlatformUtils.updatePageAction(true, rules, 0, 1, rules.length);
                reloadTable();
                App.load("/v1/stack/" + App.currentStack() + "/contents", {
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
                        "method": "NONE"
                    },
                    "decoy": {
                        "uri": "",
                        "method": "POST"
                    },
                    "fields": [],
                    "action": {
                        "action": "RECORD",
                        "fileIdentifier": "",
                        "responseCode": "",
                        "parameter": ""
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
            $("#actionParameter").val(RuleUtils.getActionParam(rule.action));
            $("#uri").val(rule.scope.uri);
            $("#method").val(rule.scope.method);
            $("#decoyUri").val(rule.decoy.uri);
            $("#decoyMethod").val(rule.decoy.method).change();
            $("#errorPage").val(rule.action.fileIdentifier);
            $("#fields").html("");
            PlatformUtils.loadListInSelect2("fields", rule.fields, true);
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
                Validations.lengthInRange($("#uri"), null, 1024, false);
                Validations.inList($("#method"), ["NONE", "GET", "HEAD", "POST", "PUT", "DELETE", "OPTIONS"], false);
                Validations.lengthInRange($("#decoyUri"), 1, 1024, false);
                Validations.inList($("#decoyMethod"), ["GET", "POST"], false);
                if (PlatformUtils.getTrimmedValue("decoyMethod") == "POST") {
                    Validations.lengthInRange($("#fields"), 0, 1024, false);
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

            rule.ruleName = PlatformUtils.getTrimmedValue("ruleName");
            rule.message = PlatformUtils.getTrimmedValue("ruleMessage");
            rule.priority = PlatformUtils.getTrimmedValue("rulePriority");
            rule.scope = {};
            rule.scope.uri = PlatformUtils.getTrimmedValue("uri");
            rule.scope.method = PlatformUtils.getTrimmedValue("method");
            rule.decoy = {};
            rule.decoy.uri = PlatformUtils.getTrimmedValue("decoyUri");
            rule.decoy.method = PlatformUtils.getTrimmedValue("decoyMethod");
            rule.fields = PlatformUtils.getTrimmedValue("fields");
            rule.action = RuleUtils.getRuleAction();

            App.save('POST',
                source,
                "/v1/stack/" + App.currentStack() + "/adc", {
                    referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:DECEPTION",
                    configuration: JSON.stringify(rule),
                    action: action,
                },
                "NORMAL_ACTION",
                null,
                DeceptionRules.init);
        },
        edit: function(id) {
            var ruleIndex = parseInt(id);
            if (!rules[ruleIndex]) {
                return;
            }

            DeceptionRules.showAddRuleModal(parseInt(ruleIndex));
        },
        showDeleteModal: function(DeceptionId,DeceptionName) {
            $("#deleteDeceptionId").val(DeceptionId);
             $("#deleteDeceptionName").text(DeceptionName);
            $('#deleteDeceptionModal').modal('show');
        },
        delete: function(source) {
            var ruleId = PlatformUtils.getTrimmedValue("deleteDeceptionId");
            App.save('POST',
                source,
                "/v1/stack/" + App.currentStack() + "/adc", {
                    referenceId: "LISTENER:" + App.currentListenerId() + ":PROFILES:" + App.currentProfile() + ":RULES:DECEPTION",
                    configuration: ruleId,
                    action: "DELETE",
                },
                "MODAL_ACTION",
                "deleteDeceptionModal",
                DeceptionRules.init);
        }
    }
})();

$(document).ready(function() {
    DeceptionRules.init();
});

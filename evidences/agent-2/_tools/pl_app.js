var App = function() {
    var plan = null;
    var resourceMap = {};

    var getId = function(path) {
        var url = window.location.pathname;
        var split = url.split("/" + path + "/", 2);
        if (split.length == 1) {
            return;
        }

        var id = split[1].split("/", 1);
        if (id.length == 0) {
            return;
        }

        return id[0];
    };

    var isStackFeatureEnabledInternal = function (plan, feature) {
        let enabled = false;
        if (plan.features[feature] != undefined && plan.features[feature] != null) {
            enabled = plan.features[feature] === true;
        }

        return enabled;
    }

    var isFeatureEnabledInternal = function(plan, app, feature) {
        if (plan["apps"][app] == null
            || plan["apps"][app] == undefined
            || plan.apps[app].features[feature] === null
            || plan.apps[app].features[feature] === undefined
            || plan.apps[app].features[feature].state !== "NONE") {
            return true;
        }

        return false;
    };

    var getFeatureThresholdInternal = function(plan, app, feature) {
        if (plan["apps"][app] == null) {
            return app;
        }

        if (plan.apps[app].features[feature] == null || plan.apps[app].features[feature].enabled == false || plan.apps[app].features[feature].limit == null) {
            return -1;
        }

        if (plan.apps[app].features[feature].limit.type == "FIXED") {
            return plan.apps[app].features[feature].limit.threshold;
        }

        return -1;
    };

    var getAppNameInternal = function(plan, app) {
        if (plan["apps"][app] == null) {
            return app;
        }

        return plan["apps"][app].name
    };

    var isAppSubscribedInternal = function(plan, app) {
        if (plan.apps[app] != undefined && plan.apps[app] != null) {
            return true;
        }

        return false;
    };

    var isTransparentInternal = function(plan) {
        if (plan.apps["DDOS"] == undefined || plan.apps["DDOS"] == null) {
            return false;
        }

        if (plan.apps["WAF"] == undefined || plan.apps["WAF"] == null) {
            return false;
        }

        return true;
    };

    var showContentWithAppAndFeatureAccessInternal = function(plan) {
        if (isTransparentInternal(plan) == true) {
            $(".showTransparentConf").removeClass("d-none");
            $(".hideTransparentConf").addClass("d-none");
        }

        for (let app in plan.apps) {
            switch (app) {
                case "WAF":
                case "ADC": {
                    if (plan.apps[app].features.ANALYTICS != undefined && plan.apps[app].features.ANALYTICS.enabled == true) {
                        $(".showWafAnalytics").removeClass("d-none");
                    }

                    var features = plan.apps[app].features;
                    for (let feature in features) {
                        if (features[feature] && features[feature].state === "NONE") {
                            continue;
                        }

                        switch (feature) {
                            case "WAF": {
                                $(".showWafConf").removeClass("d-none");
                                break;
                            }
                            case "SLB": {
                                $(".showSlbConf").removeClass("d-none");
                                break;
                            }
                            case "LISTENER_SERVER_GROUPS": {
                                $(".showServerGroupsConf").removeClass("d-none");
                                break;
                            }
                            case "LISTENER_PERFORMANCE_COMPRESSION": {
                                $(".showPerformanceCompConf").removeClass("d-none");
                                break;
                            }
                            case "SESSION_TABLE": {
                                $(".showSessionConf").removeClass("d-none");
                                break;
                            }
                        }
                    }

                    $(".showAdcConf").removeClass("d-none");
                    break;
                }
                case "SLB": {
                    if (plan.apps[app].features.ANALYTICS != undefined && plan.apps[app].features.ANALYTICS.enabled == true) {
                        $(".showSlbAnalytics").removeClass("d-none");
                    }

                    var features = plan.apps[app].features;
                    for (let feature in features) {
                        if (features[feature] && features[feature].state === "NONE") {
                            continue;
                        }

                        switch (feature) {
                            case "SESSION_TABLE": {
                                $(".showSessionConf").removeClass("d-none");
                                break;
                            }
                        }
                    }

                    $(".showSlbConf").removeClass("d-none");
                    break;
                }
                case "BLK":
                case "DDOS": {
                    if (plan.apps[app].features.ANALYTICS != undefined && plan.apps[app].features.ANALYTICS.enabled == true) {
                        $(".showDDosAnalytics").removeClass("d-none");
                    }

                    $(".showDdosConf").removeClass("d-none");
                    break;
                }
                case "RDNS": {
                    if (plan.apps[app].features.ANALYTICS != undefined && plan.apps[app].features.ANALYTICS.enabled == true) {
                        $(".showRdnsAnalytics").removeClass("d-none");
                    }

                    var features = plan.apps[app].features;
                    for (let feature in features) {
                        if (features[feature]["enabled"] !== true) {
                            continue;
                        }

                        switch (feature) {
                            case "SEC_DNS": {
                                $(".showSecureDNSConf").removeClass("d-none");
                                break;
                            }
                            case "DNS_FW": {
                                $(".showDNSFirewallConf").removeClass("d-none");
                                break;
                            }
                        }
                    }

                    $(".showRdnsConf").removeClass("d-none");
                    break;
                }
                default: {
                    break;
                }
            }
        }
    };

    return {
        init: function() {
            // Security Handling
            $("input[type=password]").attr("autocomplete", "off");
            // Init Handling
            $(window).on('resize', function() {
                if ($("#app-container").hasClass("help-hidden ltr rounded menu-default menu-sub-hidden sub-show-temporary") == true) {
                    return;
                }

                $("#app-container").removeClass();
                $("#app-container").addClass("menu-default help-hidden sub-hidden ltr rounded menu-sub-hidden");
            });


            if ($("meta[name='username']").attr("content") == null) {
                return;
            }

            let theme = $.cookie("theme");
            if (theme == null) {
                $.cookie("theme", "light");
            }

            $(".currentUserName").text($("meta[name='username']").attr("content"));
            if ($("meta[name='stackName']").attr("content") != null) {
                $(".currentStackName").each(function() {
                    $(this).html(PlatformUtils.htmlEncode($("meta[name='stackName']").attr("content")));
                });
            }

            let passwordExpiry = $("meta[name='passwordExpiry']").attr("content");
            let passwordExpiryPeriod = $("meta[name='passwordExpiryPeriod']").attr("content");
            if (passwordExpiry && passwordExpiryPeriod) {
                let passwordExpiryDate = moment(Number(passwordExpiry));
                let daysLeft = Number(passwordExpiryDate.diff(moment(), 'days')) + Number(passwordExpiryPeriod);
                if (daysLeft < 0) {
                    daysLeft = 0;
                }

                if (daysLeft <= 7) {
                    PlatformUtils.notify("warning", 'Your Password is going to expire in ' + daysLeft + ' Days, Please change from <a class="font-weight-bold" href="/profile">here</a>. <button type="button" class="close" data-dismiss="alert" aria-label="Close"><span aria-hidden="true">x</span></button>');
                }
            }
        },
        isRestricted: function (permission, path) {
            if (!permission) {
                return true;
            }

            var restricted = permission.restrictions[path];
            if (restricted == null || restricted === undefined) {
                return false;
            }

            if (restricted == true) {
                return true;
            } else {
                return false;
            }
        },
        getAccess: function(permission, path) {
            if (!permission) {
                return "NONE";
            }

            if (!path) {
                return permission.access;
            }

            if (App.isRestricted(permission, path) == true) {
                return "NONE";
            }

            if (permission.overrides.hasOwnProperty(path) == true) {
                return permission.overrides[path].access;
            }

            // Check if parent exists. If yes, return parent permission
            let subPath = path.substring(0, path.lastIndexOf(":"));
            while (subPath) {
                if (permission.overrides.hasOwnProperty(subPath) == true) {
                    if (App.isRestricted(permission, subPath) == true) {
                        return "NONE";
                    }

                    return permission.overrides[subPath].access;
                }

                subPath = subPath.substring(0, subPath.lastIndexOf(":"));
            }

            // If no parent is found, check if child exists. If yes, return VISIBLE
            for (let key in permission.overrides) {
                if (key.startsWith(path) == true) {
                    return permission.access;
                }
            }

            // If Global (ALL) scope exists
            if (permission.overrides.hasOwnProperty("ALL") == true) {
                return permission.overrides["ALL"].access;
            }

            return permission.access;
        },
        currentAccess: function() {
            return $("meta[name='access']").attr("content");
        },
        fetchPlan: function(callback, stackId) {
            if (stackId == null || stackId == undefined) {
                stackId = App.currentStack();
            }

            App.load("/v1/stack/" + stackId + "/plan", {}, function(data) {
                plan = data;
                if (callback != null && callback != undefined) {
                    callback(data);
                }
            });
        },
        fetchSystemPlan: function(callback) {
            App.load("/v1/system/plan", {}, function(data) {
                plan = data;
                if (callback != null && callback != undefined) {
                    callback(plan);
                }
            });
        },
        isStackFeatureEnabled: function(feature, callback) {
            let enabled = false;
            if (plan != null) {
                enabled = isStackFeatureEnabledInternal(plan, feature);
                if (callback) {
                    callback(enabled);
                }
            } else {
                App.fetchPlan(function(plan) {
                    enabled = isStackFeatureEnabledInternal(plan, feature);
                    if (callback) {
                        callback(enabled);
                    }
                });
            }

            return enabled;
        },
        isFeatureEnabled: function(app, feature) {
            let enabled = false;
            if (plan != null) {
                enabled = isFeatureEnabledInternal(plan, app, feature);
            } else {
                App.fetchPlan(function(plan) {
                    enabled = isFeatureEnabledInternal(plan, app, feature);
                });
            }

            return enabled;
        },
        getFeatureThreshold: function(app, feature) {
            let threshold = null;
            if (plan != null) {
                threshold = getFeatureThresholdInternal(plan, app, feature);
            } else {
                App.fetchPlan(function(plan) {
                    threshold = getFeatureThresholdInternal(plan, app, feature);
                });
            }

            return threshold;
        },
        getAppName: function(app) {
            let name = null;
            if (plan != null) {
                name = getAppNameInternal(plan, app);
            } else {
                App.fetchPlan(function(plan) {
                    name = getAppNameInternal(plan, app);
                });
            }

            return name;
        },
        currentAccessConf: function() {
            let conf = $("meta[name='accessConf']").attr("content");
            if (!conf) {
                return;
            }

            return JSON.parse(conf);
        },
        isCluster: function() {
            return $("meta[name='cluster']").attr("content").toLowerCase() === 'true';
        },
        currentAuthority: function() {
            return $("meta[name='authority']").attr("content");
        },
        fetchMetatagString: function(tag) {
            return $("meta[name='" + tag + "']").attr("content");
        },
        fetchMetatagBoolean: function(tag) {
            return $("meta[name='" + tag + "']").attr("content").toLowerCase() === 'true';
        },
        currentStack: function() {
            return $("meta[name='stackId']").attr("content");
        },
        currentZone: function() {
            return $("meta[name='zoneId']").attr("content");
        },
        currentZoneName: function() {
            return $("meta[name='zoneName']").attr("content");
        },
        currentApp: function() {
            let currentApp = $("meta[name='currentApp']").attr("content");
            if (currentApp != undefined) {
                currentApp = currentApp.toUpperCase();
            }

            return currentApp;
        },
        currentResource: function() {
            return $("meta[name='resourceId']").attr("content");
        },
        currentResourceName: function() {
            return $("meta[name='resourceName']").attr("content");
        },
        currentListenerType: function() {
            return $("meta[name='listenerType']").attr("content");
        },
        currentInstance: function() {
            return getId("instance");
        },
        currentInstanceType: function() {
            return $("meta[name='instanceType']").attr("content");
        },
        currentIntegrationId: function() {
            var url = window.location.pathname;
            var split = url.split("/integration/", 2);
            if (split.length == 1) {
                return;
            }

            var integrationId = split[1].split("/", 1);
            if (typeof (integrationId) == "object") {
                return integrationId[0];
            }

            return integrationId;
        },
        currentListenerId: function() {
            var url = window.location.pathname;
            var split = url.split("/listener/", 2);
            if (split.length == 1) {
                return;
            }

            var listenerId = split[1].split("/", 1);
            if (typeof (listenerId) == "object") {
                return listenerId[0];
            }

            return listenerId;
        },
        currentWafListenerId: function() {
            var url = window.location.pathname;
            var split = url.split("/waf/", 2);
            if (split.length == 1) {
                return;
            }

            var listenerId = split[1].split("/", 1);
            if (typeof (listenerId) == "object") {
                return listenerId[0];
            }

            return listenerId;
        },
        currentSsliListenerId: function() {
            var url = window.location.pathname;
            var split = url.split("/ssli/", 2);
            if (split.length == 1) {
                return;
            }

            var listenerId = split[1].split("/", 1);
            if (typeof (listenerId) == "object") {
                return listenerId[0];
            }

            return listenerId;
        },
        currentNetworkId: function() {
            var url = window.location.pathname;
            var split = url.split("/network/", 2);
            if (split.length == 1) {
                return;
            }

            var networkId = split[1].split("/", 1);
            if (typeof (networkId) == "object") {
                return networkId[0];
            }

            return networkId;
        },
        currentHostMachine: function() {
            var url = window.location.pathname;
            var split = url.split("/machine/", 2);
            if (split.length == 1) {
                return;
            }

            var hostInstanceId = split[1].split("/", 1);
            if (typeof (hostInstanceId) == "object") {
                return hostInstanceId[0];
            }

            return hostInstanceId;
        },
        currentRdnsZoneId: function() {
            var url = window.location.pathname;
            var split = url.split("/zone/", 2);
            if (split.length == 1) {
                return;
            }

            var zoneId = split[1].split("/", 1);
            if (typeof (zoneId) == "object") {
                return zoneId[0];
            }

            return zoneId;
        },
        currentRdnsSiteId: function() {
            var url = window.location.pathname;
            var split = url.split("/site/", 2);
            if (split.length == 1) {
                return;
            }

            var siteId = split[1].split("/", 1);
            if (typeof (siteId) == "object") {
                return siteId[0];
            }

            return zoneId;
        },
        currentProfile: function() {
            var url = window.location.href;
            var split = url.split("profileId=", 2);
            if (split.length == 1) {
                return;
            }

            var profileId = split[1].split("&", 1);
            if (typeof (profileId) == "object") {
                return profileId[0];
            }

            return profileId;
        },
        currentProfileId: function() {
            var url = window.location.href;
            var split = url.split("/profile/", 2);
            if (split.length == 1) {
                return;
            }

            var profileId = split[1].split("?", 1);
            if (typeof (profileId) == "object") {   
                return profileId[0];
            }

            return profileId;
        },
        currentPortFilterId: function() {
            var url = window.location.href;
            var split = url.split("/filter/", 2);
            if (split.length == 1) {
                return;
            }

            var portId = split[1].split("?", 1);
            if (typeof (portId) == "object") {
                return portId[0];
            }

            return portId;
        },
        currentStatefulPolicyId: function() {
            var url = window.location.href;
            var split = url.split("/connection/", 2);
            if (split.length == 1) {
                return;
            }

            var portId = split[1].split("?", 1);
            if (typeof (portId) == "object") {
                return portId[0];
            }

            return portId;
        },
        currentNetwork: function() {
            var url = window.location.href;
            var split = url.split("networkId=", 2);
            if (split.length == 1) {
                return;
            }

            var networkId = split[1].split("&", 1);
            if (typeof (networkId) == "object") {
                return networkId[0];
            }

            return networkId;
        },
        currentNetworkId: function() {
            var url = window.location.href;
            var split = url.split("/network/", 2);
            if (split.length == 1) {
                return;
            }

            var networkId = split[1].split("?", 1);
            if (typeof (networkId) == "object") {
                return networkId[0];
            }

            return networkId;
        },
        currentGroupId: function() {
            var url = window.location.pathname;
            var split = url.split("/usergroup/", 2);
            if (split.length == 1) {
                return;
            }

            var groupId = split[1].split("/", 1);
            if (typeof (groupId) == "object") {
                return groupId[0];
            }

            return groupId;
        },
        currentMitigationInstanceId: function() {
            var url = window.location.pathname;
            var split = url.split("/instance/", 2);
            if (split.length == 1) {
                return;
            }

            var instanceId = split[1].split("/", 1);
            if (typeof (instanceId) == "object") {
                return instanceId[0];
            }

            return instanceId;
        },
        currentServerGroup: function() {
            var url = window.location.href;
            var split = url.split("groupId=", 2);
            if (split.length == 1) {
                return;
            }

            var groupId = split[1].split("&", 1);
            if (typeof (groupId) == "object") {
                return groupId[0];
            }

            return groupId;
        },
        currentAuthProfileId: function() {
            var url = window.location.pathname;
            var split = url.split("/authentication/", 2);
            if (split.length == 1) {
                return;
            }

            var authId = split[1].split("/", 1);
            if (typeof (authId) == "object") {
                return authId[0];
            }

            return authId;
        },
        currentNetworkId: function() {
            var url = window.location.pathname;
            var split = url.split("/network/", 2);
            if (split.length == 1) {
                return;
            }

            var networkId = split[1].split("/", 1);
            if (typeof (networkId) == "object") {
                return networkId[0];
            }

            return networkId;
        },
        showContentWithAccess: function(minAccess) {
            if (App.showActionsWithMinAccess(minAccess) == true) {
                $(".hasAccess").removeClass("d-none");
            } else {
                $(".hasNoAccess").removeClass("d-none");
            }
        },
        isAppSubscribed: function(app, callback) {
            let subscribed = false;
            if (plan != null) {
                subscribed = isAppSubscribedInternal(plan, app);
                if (callback != null && callback != undefined) {
                    callback(subscribed);
                }
            } else {
                App.fetchPlan(function(plan) {
                    subscribed = isAppSubscribedInternal(plan, app);
                    if (callback != null && callback != undefined) {
                        callback(subscribed);
                    }
                });
            }

            return subscribed;
        },
        getStackAppMap: function(callback) {
            let apps = false;
            if (plan != null) {
                apps = plan.apps;
                if (callback != null && callback != undefined) {
                    callback(apps);
                }
            } else {
                App.fetchPlan(function(plan) {
                    apps = plan.apps;
                    if (callback != null && callback != undefined) {
                        callback(apps);
                    }
                });
            }

            return apps;
        },
        isTransparent: function() {
            let transparent = false;
            if (plan != null) {
                transparent = isTransparentInternal(plan);
            } else {
                App.fetchPlan(function(plan) {
                    transparent = isTransparentInternal(plan);
                });
            }

            return transparent;
        },
        showContentWithAppAndFeatureAccess: function() {
            let instanceId = $("meta[name='instanceId']").attr("content");
            if (instanceId != undefined && instanceId != null) {
                return;
            }

            if (plan != null) {
                showContentWithAppAndFeatureAccessInternal(plan);
            } else {
                App.fetchPlan(function(plan) {
                    showContentWithAppAndFeatureAccessInternal(plan);
                });
            }
        },
        getResourcePath: function(zoneId, listenerId) {
            let path = zoneId;
            if (path && listenerId) {
                path = path + ":" + listenerId;
            }
        },
        getAccessValue: function(access) {
            switch (access) {
                case "NONE":
                    return 0;
                case "VISIBLE":
                    return 1;
                case "READ":
                    return 2;
                case "READ_WRITE":
                    return 3;
                case "ADMIN":
                    return 4;
            }
        },
        parseScope: function(config) {
            let scope = "ALL";
            if (config === null || config == undefined || config === "") {
                return scope;
            }

            let resource = App.parseResource(config);
            if (resource == null) {
                return scope;
            }

            scope = resource.app;
            if (resource.referenceId.length > 0) {
                scope += ":" + resource.referenceId;
            }

            return scope;
        },
        showActionsWithMinAccess: function(minAccess) {
            if (App.getAccessValue(minAccess) > App.getAccessValue(App.currentAccess())) {
                return false;
            }

            return true;
        },
        loadInstances: function(element, addAll, callback, app) {
            App.load("/v1/instances", {}, function(conf) {
                let instances = conf;
                let dropList = '';
                if (addAll == true) {
                    dropList += '<option id="group" value="ALL">&nbsp;' + 'ALL' + '</option>';
                }

                for (var i in instances) {
                    var instance = instances[i];
                    var categories = JSON.parse(instance.category);
                    if (app && categories.includes(app) == false) {
                        continue;
                    }

                    dropList += '<option value="' + instance.instanceId + '">&nbsp;&nbsp;' + instance.instanceName + '</option>';
                }

                $("#" + element).html("");
                $("#" + element).html(dropList);
                $('#' + element + ' option:eq(0)').prop('selected', true);
                if (callback != null && callback != undefined) {
                    callback(instances);
                }
            });
        },
        loadStacks: function(element, addAll, callback, app) {
            App.load("/v1/stacks", {}, function(conf) {
                let stacks = conf;
                let stackMap = {};
                if (addAll == true) {
                    stackMap["ALL"] = "ALL";
                }

                for (var key in stacks) {
                    var stack = stacks[key].stack;
                    var plane = JSON.parse(stack.plan);
                    if (app && plane.apps 
                        && (plane.apps[app] == undefined || plane.apps[app] == null)) {
                        continue;
                    }

                    stackMap[stack.stackId]  = stack.stackName;
                }

                PlatformUtils.loadObjectInSelect2(element, stackMap, false);
                if (Object.keys(stackMap).length > 0) {
                    $('#' + element + ' option:eq(0)').prop('selected', true);
                }

                if (callback != null && callback != undefined) {
                    callback(stacks);
                }
            });
        },
        loadStackInstances: function(element, addAll, callback, app) {
            App.load("/v1/stack/" + App.currentStack() + "/instances", {}, function(conf) {
                let instances = conf;
                let dropList = '';
                if (addAll == true) {
                    dropList += '<option id="group" value="">&nbsp;' + 'ALL' + '</option>';
                }

                for (var i in instances) {
                    var instance = instances[i];
                    var categories = JSON.parse(instance.category);
                    if (app && categories.includes(app) == false) {
                        continue;
                    }

                    dropList += '<option value="' + instances[i].instanceId + '">&nbsp;&nbsp;' + instances[i].instanceName + '</option>';
                }

                $("#" + element).html("");
                $("#" + element).html(dropList);
                $('#' + element + ' option:eq(0)').prop('selected', true);
                if (callback != null && callback != undefined) {
                    callback(instances);
                }
            });
        },
        loadResources: function(element, appOnly, addAll, callback, specificApp, isAppDisabled, negateApp, stackId, defaultSelect) {
            if (stackId == null || stackId == '' || stackId == undefined) {
                stackId = App.currentStack()
            }

            App.load("/v1/stack/" + stackId + "/mappings", { }, function(config) {
                let appMappings = JSON.parse(config);
                let dropList = '';
                let authority = App.currentAuthority();
                let access = App.currentAccessConf();
                if (appOnly == true) {
                    for (var app in appMappings) {
                        if ((specificApp != null || specificApp != undefined) && app != specificApp) {
                            continue;
                        }

                        if (app == "SCAN") {
                            continue;
                        }

                        if (App.getAccessValue(App.getAccess(access, app)) > App.getAccessValue("VISIBLE") || authority == "SYSTEM") {
                            if (app == negateApp) {
                                continue;
                            }

                            dropList += '<option id="group' + app + '" value="' + app + '">&nbsp;' + App.getAppName(app) + '</option>';
                            resourceMap[app] = App.getAppName(app);
                        }
                    }
                } else {
                    if (addAll == true && Object.keys(appMappings).length > 0 
                            && (App.getAccessValue(App.getAccess(access)) >= App.getAccessValue("VISIBLE") || authority == "SYSTEM")) {
                        dropList += '<option id="group" value="ALL">ALL</option>';
                        resourceMap["ALL"] = "ALL";
                    }

                    let disableApp = "";
                    if (isAppDisabled == true) {
                        disableApp = " disabled ";
                    }

                    for (var app in appMappings) {
                        if ((specificApp != null || specificApp != undefined) && app != specificApp) {
                            continue;
                        }

                        if (App.getAccessValue(App.getAccess(access, app)) >= App.getAccessValue("VISIBLE") || authority == "SYSTEM") {
                            if (app == negateApp) {
                                continue;
                            }

                            if (app == "SCAN") {
                                continue;
                            }

                            dropList += '<option id="group' + app + '" value="' + app + '" ' + disableApp + '>&nbsp;' + App.getAppName(app) + '</option>';
                            resourceMap[app] = App.getAppName(app);
                        }

                        switch (app) {
                            case "BLK":
                            case "DNS":
                            case "DDOS":
                            case "RDNS":
                            case "ADC":
                            case "LLB":
                            case "WAF":
                            case "SCAN":
                            case "SLB":
                            case "CDN":
                            case "ACDN": {
                                for (var profile in appMappings[app]) {
                                    if (App.getAccessValue(App.getAccess(access, app + ":" + profile)) > App.getAccessValue("VISIBLE") || authority == "SYSTEM") {
                                        dropList += '<option value="' + app + ":" + profile + '">&nbsp;&nbsp;&nbsp;' + appMappings[app][profile] + '</option>';
                                        resourceMap[profile] = appMappings[app][profile];
                                    }
                                }

                                break;
                            }
                            default: {
                                break;
                            }
                        }
                    }
                }

                $("#" + element).html("");
                $("#" + element).html(dropList);
                if (defaultSelect !== false) {
                    $('#' + element + ' option:eq(0)').prop('selected', true);
                }

                if (callback != null && callback != undefined) {
                    callback(appMappings);
                }
            });
        },
        getResourceMap: function() {
            return resourceMap;
        },
        load: function(url, data, load, source) {
            if (source != undefined) {
                PlatformUtils.updateSource(source);
            }

            $.ajax({
                type: 'GET',
                url: url,
                data: data,
                error: function(jqXHR) {
                    PlatformUtils.handleError(jqXHR);
                },
                success: function(response) {
                    if (response.valid == false) {
                        return;
                    }

                    load(response.data, response.metadata, response.valid);
                },
                complete: function() {
                    if (source != undefined) {
                        PlatformUtils.resetSource(source);
                    }
                }
            });
        },
        loadStatic: function(url, load) {
            $.ajax({
                type: 'GET',
                url: url,
                success: function(data) {
                    load(data);
                }
            });
        },
        save: function(type, source, url, data, action, modal, init) {
            var elements = "";
            switch (action) {
                case "MODAL_ACTION":
                case "NORMAL_ACTION": {
                    PlatformUtils.updateSource(source);
                    break;
                }
                case "ROW_ACTION": {
                    elements = PlatformUtils.hideRowActions(source);
                    break;
                }
            }

            PlatformUtils.prepareAjax();
            $.ajax({
                type: type,
                url: url,
                data: data,
                error: function(jqXHR) {
                    PlatformUtils.handleError(jqXHR);
                },
                success: function(response) {
                    if (action != "ROW_ACTION") {
                        PlatformUtils.resetSource(source);
                    }

                    if (response.valid == false) {
                        PlatformUtils.notify('danger', response.message, 7000);
                    } else {
                        PlatformUtils.notify('success', response.message, 4000);
                        if (init != undefined) {
                            init(response.data);
                        }
                    }
                },
                complete: function() {
                    switch (action) {
                        case "ROW_ACTION": {
                            PlatformUtils.showRowActions(source, elements);
                            return
                        }
                        case "MODAL_ACTION": {
                            $('#' + modal).modal('hide');
                        }
                    }
                }
            });
        },
        upload: function(type, source, url, data, action, modal, init, fileName, uploadedFiles, totalFiles) {
            var elements = "";
            switch (action) {
                case "MODAL_ACTION":
                case "NORMAL_ACTION": {
                    PlatformUtils.updateSource(source);
                    break;
                }
                case "ROW_ACTION": {
                    elements = PlatformUtils.hideRowActions(source);
                    break;
                }
            }

            PlatformUtils.prepareAjax();
            $.ajax({
                type: type,
                url: url,
                data: data,
                processData: false,
                contentType: false,
                xhr: function() {
                    var xhr = new window.XMLHttpRequest();
                    xhr.upload.addEventListener("progress", function(evt) {
                        if (evt.lengthComputable) {
                            $(".progress-fill").addClass("indeterminate");
                            var percentComplete = 0;
                            if (PlatformUtils.checkNull(uploadedFiles) == false && PlatformUtils.checkNull(uploadedFiles) == false){
                                percentComplete = ((uploadedFiles + evt.loaded / evt.total) / totalFiles) * 100;
                            } else{
                                percentComplete = (evt.loaded / evt.total) * 100;
                            }

                            let total = CommonUtils.readableSize(evt.total, 1, true).toString().replace(/,/g, " ");
                            let visualProgress = Math.min(percentComplete * 100, 100) * CommonUtils.getRandomIntInclusive(3,7) * 0.1; 
                            let uploaded = CommonUtils.readableSize(0.01 * visualProgress  * evt.loaded, 1, true).toString().replace(/,/g, " ");
                            $(".progress-fill").css("width", visualProgress + "%");
                            $("#uploadProgressText").text(`${uploaded} / ${total}`);
                        }
                    }, false);
                    return xhr;
                },
                error: function(jqXHR) {
                    PlatformUtils.handleError(jqXHR);
                },
                success: function(response) {
                    if (action != "ROW_ACTION") {
                        PlatformUtils.resetSource(source);
                    }

                    if (response.valid == false) {
                        if ($("#status").length > 0) {
                            $("#status").text("File upload failed.");
                            setTimeout(function(){ $(".progress-container").hide(); $("#status").addClass('d-none')}, 2000);
                        } else {
                            PlatformUtils.notify('danger', response.message, 7000);
                        }
                    } else {
                        if ($("#status").length > 0) {
                            $(".progress-fill").animate({ width: "100%" }, 1000);
                            $("#status").text("File uploaded successfully!");
                            setTimeout(function() { $(".progress-container").hide(); $("#status").addClass('d-none') }, 2000);
                        } else {
                            PlatformUtils.notify('success', response.message, 4000);
                        }

                        if (init != undefined) {
                            init(response.data);
                        }
                    }
                },
                complete: function() {
                    switch (action) {
                        case "ROW_ACTION": {
                            PlatformUtils.showRowActions(source, elements);
                            return
                        }
                        case "MODAL_ACTION": {
                            $('#' + modal).modal('hide');
                            $('#' + modal).on('hidden.bs.modal', function() {
                                PlatformUtils.resetSource(source);
                            });
                        }
                    }
                }
            });
        },
        parseResource: function(path) {
            let data = null;
            if (path != undefined && path != null && path != "" && path != "ALL") {
                data = {};
                let index = path.indexOf(':');
                if (index == -1) {
                    data.app = path;
                    data.referenceId = "";
                } else {
                    data.app = path.substring(0, index);
                    data.referenceId = "";
                    if (path.length > index + 1) {
                        data.referenceId = path.substring(index + 1);
                    }
                }
            }

            return data;
        },
        download: function(url, data, source) {
            if (source != undefined) {
                PlatformUtils.updateSource(source);
            }

            $.ajax({
                type: 'GET',
                url: url,
                data: data,
                xhrFields: {
                    responseType: 'blob' // Handle binary file responses
                },
                error: function(jqXHR) {
                    PlatformUtils.handleError(jqXHR);
                },
                success: function(response, status, xhr) {
                    let filename = xhr.getResponseHeader('Content-Disposition')?.split('filename=')[1] || 'downloaded_file';
                    filename = filename.replace(/"/g, '') || 'file';

                    let blob = new Blob([response], { type: xhr.getResponseHeader('Content-Type') });
                    let link = document.createElement('a');
                    link.href = window.URL.createObjectURL(blob);
                    link.download = filename;
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                },
                complete: function() {
                    if (source != undefined) {
                        PlatformUtils.resetSource(source);
                    }
                }
            });
        }

    }
}();

jQuery(document).ready(function() {
    App.init();
});

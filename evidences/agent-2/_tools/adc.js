var ADC = function() {
    let isGraphDrawn = false;
    var charts = {};
    const response_status = ["1XX", "2XX", "3XX", "4XX", "5XX"];
    const methods = ["GET", "POST", "PUT", "DELETE", "HEAD"];
    const codes = ['a01', 'a02', 'a03', 'a04', 'a05', 'a06', 'a07', 'a08', 'a09', 'a10'];
    const name = ["Broken Access Control",
       "Security Misconfiguration",
       "Software Supply Chain Failures",
       "Cryptographic Failures",
       "Injection",
       "Insecure Design",
       "Authentication Failures",
       "Software and Data Integrity Failures",
       "Logging & Alerting Failures",
       "Mishandling of Exceptional Conditions"
    ];


    var owaspData = function() {
        let owasp = {};
        codes.forEach((element, index) => {
            owasp[element] = {};
            owasp[element]['name'] = name[index];
            owasp[element]['value'] = 0;
            owasp[element]['ratio'] = 0;
        });
        return owasp;
    }

    var updateOwaspGraph = function(graphs) {
        let owasp = owaspData();
        const regex = /(a\d+)/gm;
        let data = graphs["owasp2025"].data;
        let types = Object.keys(data);
        let total = 0
        for (let type of types) {
            let group = type.match(regex);
            if (group !== null && owasp[group[0]]) {
                owasp[group[0]].value = data[type][0];
                total += data[type][0];
            }
        }

        for (let code of codes) {
            if (total != 0) {
                owasp[code].ratio = (owasp[code].value * 100).toFixed(0).toString() / total + '%';
            }
            $("#" + code).text(owasp[code].value);
            $("#" + code + "p").css("width", owasp[code].ratio);
        }
    };

    var updateResponseStatus = function(graphs) {
        let data = graphs["responseStatus"].data;
        let ratios = {};
        for (var status of response_status) {
            ratios[status] = {};
            if (data[status] == null || data[status] == undefined) {
                data[status] = [0];
            }

            ratios[status]["value"] = CommonUtils.sum(data[status]);
            let val = CommonUtils.sum(graphs["requestChart"].data.request) + CommonUtils.sum(graphs["incidentChart"].data.request);
            if (val != 0) {
                let ratio = (ratios[status]["value"] * 100) / val;
                ratios[status]["ratio"] = ratio.toFixed(0).toString() + '%';
            } else {
                ratios[status]["ratio"] = '0%';
            }
        }

        $("#1xx").text(ratios["1XX"].value);
        $("#1xxp").css("width", ratios["1XX"].ratio);
        $("#2xx").text(ratios["2XX"].value);
        $("#2xxp").css("width", ratios["2XX"].ratio);
        $("#3xx").text(ratios["3XX"].value);
        $("#3xxp").css("width", ratios["3XX"].ratio);
        $("#4xx").text(ratios["4XX"].value);
        $("#4xxp").css("width", ratios["4XX"].ratio);
        $("#5xx").text(ratios["5XX"].value);
        $("#5xxp").css("width", ratios["5XX"].ratio);

    };

    var updateResponseMethods = function(graphs) {
        let data = graphs["topMethods"].data;
        let dataset = {};
        let total = 0;

        for (var method of methods) {
            dataset[method] = {};
            if (data[method] == null || data[method] == undefined) {
                total = total + 0;
                dataset[method]['value'] = 0;
            } else {
                total = total + data[method][0];
                dataset[method]['value'] = data[method][0];
            }
        }

        for (var key of methods) {
            if (total != 0) {
                let ratio = (data[key] * 100) / total;
                dataset[key]['ratio'] = ratio.toFixed(0).toString() + '%';
            } else {
                dataset[key]['ratio'] = '0%';
            }
        }

        $("#get").text(dataset["GET"].value);
        $("#getp").css("width", dataset["GET"].ratio);
        $("#post").text(dataset["POST"].value);
        $("#postp").css("width", dataset["POST"].ratio);
        $("#put").text(dataset["PUT"].value);
        $("#putp").css("width", dataset["PUT"].ratio);
        $("#delete").text(dataset["DELETE"].value);
        $("#deletep").css("width", dataset["DELETE"].ratio);
        $("#head").text(dataset["HEAD"].value);
        $("#headp").css("width", dataset["HEAD"].ratio);
    };

    var updateRequestRatio = function(graphs) {
        let dataset = [];
        dataset.push(CommonUtils.sum(graphs["traffic"].data.requests));
        dataset.push(CommonUtils.sum(graphs["traffic"].data.drops));
        Graphs.reloadDonutChart("attackRatio", dataset);
    };

    var updateBandwidth = function(graphs) {
        let saved = CommonUtils.updateBandwidthMetrics(CommonUtils.sum(graphs["traffic"].data.saved));
        let total = CommonUtils.updateBandwidthMetrics(CommonUtils.sum(graphs["traffic"].data.rx) + CommonUtils.sum(graphs["traffic"].data.tx));
        $("#usedBandwidth").text(total.value);
        $("#usedBandwidthMetric").text(total.metric);
        $("#savedBandwidth").text(saved.value);
        $("#savedBandwidthMetric").text(saved.metric);
    };

    return {
        drawDashboard: function(graphs) {
            if (isGraphDrawn == false) {
                new PerfectScrollbar("#map-scroll");
                isGraphDrawn = true;
                ADC.drawGraphs(graphs);
                ADC.reloadData(graphs);
            } else {
                ADC.reloadData(graphs);
            }
        },
        drawGraphs: function(graphs) {
            charts["requestChart"] = Charts.areaChart(graphs["requestChart"]);
            charts["incidentChart"] = Charts.areaChart(graphs["incidentChart"]);
            Graphs.initDonutChart("attackRatio", { "Legitimate": 0, "Attack": 0 }, "Requests", ["#003780", "#800080"]);
        },
        reloadData: function(graphs) {
            updateRequestRatio(graphs);
            updateOwaspGraph(graphs);
            updateBandwidth(graphs);
            updateResponseStatus(graphs);
            updateResponseMethods(graphs);

            Charts.loadChart(charts["countryHeatMap"], graphs["countryHeatMap"]);
            Charts.loadChart(charts["topCountryChart"], graphs["topCountryChart"]);
            Charts.loadChart(charts["topSourceChart"], graphs["topSourceChart"]);
            Charts.loadChart(charts["attackSourceChart"], graphs["attackSourceChart"]);
            Charts.loadChart(charts["requestChart"], graphs["requestChart"]);
            Charts.loadChart(charts["incidentChart"], graphs["incidentChart"]);
        }
    }
}();

var PlatformUtils = function() {
    var page = 0;
    String.prototype.trunc = String.prototype.trunc || function(n) {
        return (this.length > n) ? this.substr(0, n - 1) + "...": this;
    };

    return {
        init : function() {
            if ($.cookie("sidebar") == 0) {
                $.app.menu.toggle();
            }

            // Activate current link
            if ($("meta[name='page']").attr("content") != null) {
                let element = "#" + $("meta[name='page']").attr("content");
                $(element).addClass("active");
                if($(element).parent().parent().is('li')){
                  $(element).parent().parent().addClass("open");
                }
            }

            // Activate current link
            if ($("meta[name='subpage']").attr("content") != null) {
                let element = "#" + $("meta[name='subpage']").attr("content");
                $(element).addClass("active");
                if($(element).parent().parent().is('li')){
                  $(element).parent().parent().addClass("open");
                }
            }

            $("#m_ver_menu>ul>li").each(function() {
                if ($(this).hasClass("m-menu__item--submenu" )) {
                    var parent = this;
                    $(this).find('ul>li').each(function() {
                        if ($(this).children('a').length > 0 && $(this).children('a')[0].href == document.URL) {
                            $(this).parentsUntil("ul.m-menu__nav").each(function() {
                                if ($(this).is("li")) {
                                    $(this).addClass("m-menu__item--open m-menu__item--expanded");
                                }
                            });

                            $(this).addClass('m-menu__item--active');
                            return false;
                        }
                    })
                }

                if ($(this).children('a').length > 0 && $(this).children('a')[0].href == document.URL) {
                    $(this).addClass('m-menu__item--active');
                }
            });
        },
        hideDiv: function(element) {
            $("#" + element).addClass("d-none");
        },
        showDiv: function(element) {
            $("#" + element).removeClass("d-none");
        },
        notify: function(type, message, timeout) {
            $("#notification .alert-" + type).show();
            $("#notification .alert-" + type).html(message);
            if (timeout > 0) {
                setTimeout(function(){ $("#notification .alert-" + type).hide(); }, timeout);
            }
        },
        notifyModal : function(modal, type, message, timeout) {
            $("#" + modal + " .alert-" + type).show();
            $("#" + modal + " .alert-" + type).html(message);
            if (timeout > 0) {
                setTimeout(function() {
                    $("#" + modal + " .alert-" + type).hide();
                }, timeout);
            }
        },
        clearSidebarListSelection: function(element) {
            $('#itemList').each(function() {
                $(this).find('li').each(function() {
                    $(this).removeClass("active");
                });
            });

            if (element) {
                $("#" + element).closest("li").addClass("active");
            }
        },
        initAccordian: function() {
            $('.accordion-body').hide();
            $('.accordion-header').click(function() {
                let li = $(this).parent().parent();
                if ($(li).hasClass("active")) {
                    $(li).removeClass("active").find(".accordion-body").slideUp();
                } else {
                    $(".accordion-list > li.active .accordion-body").slideUp();
                    $(".accordion-list > li.active").removeClass("active");
                    $(li).addClass("active").find(".accordion-body").slideDown();
                }

                return false;
            });
        },
        initTable : function(element, columns) {
            let options = {
                columnDefs: columns,
                defaultColDef: {
                    resizable: true,
                    filter: true,
                    pinned: true,
                    flex: 1,
                    sortable: true,
                    pagination: true,
                    animateRows: true,
                },
                suppressPaginationPanel: false,
                onFirstDataRendered: function(params) {
                    params.api.sizeColumnsToFit();
                },
                onViewportChanged: function (params) {
                    params.api.sizeColumnsToFit();
                },
                onGridReady: function(params) {
                    params.api.sizeColumnsToFit();
                }
            };

            new agGrid.Grid(document.querySelector("#" + element), options);
            return options;
        },
        capitalize: function(string) {
            return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
        },
        updateDataRange: function(element, start, end) {
            var d = $('#' + element).data('daterangepicker');
            if (start) {
                d.setStartDate(moment(start));
            }

            if (end) {
                d.setEndDate(moment(end));
            }

        },
        initDatePicker: function(time, maxYear, callback) {
            if (maxYear === null || maxYear === undefined) {
                maxYear = moment().format('YYYY');
            }

            $('.datepicker').daterangepicker({
                timePicker: time,
                singleDatePicker: true,
                showDropdowns: true,
                minYear: 1901,
                maxYear: parseInt(maxYear, 10)
            });

            if (callback == null || callback == undefined) {
                return;
            }

            $('.datepicker').on('apply.daterangepicker', function(ev, picker) {
                var end = picker.endDate;
                callback(end);
            });
        },
        initDateRangePicker: function(time, callback, maxDate, utc) {
            $('.dateranges').daterangepicker({
                timePicker: time,
                maxDate: maxDate,
                ranges: {
                    'Past 5 Minutes': [moment().subtract(5, 'minutes'), moment()],
                    'Past 1 Hour': [moment().subtract(1, 'hours'), moment()],
                    'Today': [moment().startOf('day'), moment()],
                    'This Week': [moment().startOf('week'), moment()],
                    'This Month': [moment().startOf('month'), moment()]
                }
            });

            if (callback == null) {
                return;
            }

            $('.dateranges').on('apply.daterangepicker', function(ev, picker) {
                let label = picker.chosenLabel;
                if (picker.chosenLabel == "Custom Range") {
                    label = picker.startDate.format('MMMM D, YYYY') + ' - ' + picker.endDate.format('MMMM D, YYYY');
                }

                $(this).val(label);
                let start = 0;
                let end = 0;
                let now = 0;
                if (utc == false || utc == null || utc == undefined) {
                    start = picker.startDate.unix();
                    end = picker.endDate.unix();
                    now = moment().subtract(6, 'minutes').unix();
                    if (start < now) {
                        $("#enableAutoRefresh").prop('checked', false);
                    }

                    callback(picker.startDate, picker.endDate);
                } else {
                    start = picker.startDate.utc().unix();
                    end = picker.endDate.utc().unix();
                    now = moment().utc().subtract(6, 'minutes').unix();
                    if (start < now) {
                        $("#enableAutoRefresh").prop('checked', false);
                    }

                    callback(moment.unix(start), moment.unix(end));
                }
            });
        },
        initTimeRangePicker: function(callback) {
            $('.timerange').daterangepicker({
                timePicker: true,
                timePickerIncrement: 1,
                timePicker24Hour: true,
                locale: {
                    format: 'HH:mm'
                }
            });

            if (callback == null) {
                return;
            }

            $('.timerange').on('show.daterangepicker', function(ev, picker) {
                picker.container.find(".calendar-table").hide();
            });

            $('.timerange').on('apply.daterangepicker', function (ev, picker) {
                let startTime = picker.startDate.format('HH:mm');
                let endTime = picker.endDate.format('HH:mm');
                callback(startTime, endTime);
            });
        },
        initPageAction: function(prevCallback, nextCallback) {
            $('#prev').click(function () {
                page--;
                prevCallback();
            });

            $('#next').click(function () {
                page++;
                nextCallback();
            });
        },
        updatePageAction: function(show, list, pageNumber, pages, total, skipHide) {
            PlatformUtils.setPreview("no-preview");
            $("#emptyList").hide();
            $("#itemList").hide();
            if (list.length == 0) {
                $("#emptyList").show();
            } else {
                $("#itemList").show();
                if (PlatformUtils.getTrimmedValue("scroll-item") != undefined) {
                    new PerfectScrollbar("#scroll-item");
                }
            }

            if (skipHide == true) {
                $("#itemList").show();
            }

            if (show == false) {
                return;
            }

            if (pageNumber == null || pages == null) {
                return;
            }

            page = pageNumber
            $("#next").attr("disabled", true);
            $("#prev").attr("disabled", true);
            $("#next").addClass("disabled");
            $("#prev").addClass("disabled");
            if ((pageNumber + 1) < pages) {
                $("#next").removeClass("disabled");
                $("#next").attr("disabled", false);
            }

            if (pageNumber != 0) {
                $("#prev").removeClass("disabled");
                $("#prev").attr("disabled", false);
            }

            if (total == 0) {
                $("#totalItems").html("No items found");
            } else {
                $("#totalItems").html("Page " + (page + 1) + "/" + pages + " (total " + total + ")");
            }
        },
        resetPage: function() {
            page = 0;
        },
        getCurrentPage: function() {
            return page;
        },
        initPageTable: function(prevCallback, nextCallback) {
            PlatformUtils.initScrollBySelector('.app-chat-contacts .sidebar-body');
            PlatformUtils.initScrollBySelector('.chat-history-body');
            PlatformUtils.setPreview("no-preview");
            PlatformUtils.clearSidebarListSelection();
            PlatformUtils.initPageAction(prevCallback, nextCallback);
        },
        initScroll: function(element, options) {
            let item = document.getElementById(element);
            if (item == null || item == undefined) {
                return;
            }

            if (options == null) {
                new PerfectScrollbar("#" + element);
            } else {
                new PerfectScrollbar("#" + element, options);
            }
        },
        initScrollBySelector: function(clazz, options) {
            let item = document.querySelector(clazz);
            if (item == null || item == undefined) {
                return;
            }

            if (options == null) {
                new PerfectScrollbar(item);
            } else {
                new PerfectScrollbar(item, options);
            }
        },
        initEditorGlobal: function(callback) {
            require.config({
                baseUrl : "/assets/custom/js"
            });

            require(["ace/ace"], callback);
        },
        loadEditor: function (ace, element, callback) {
            let editor = ace.edit(element);
            editor.setFontSize("16px");
            editor.setTheme("ace/theme/crimson_editor");
            editor.getSession().setNewLineMode("unix");
            editor.setOption("showInvisibles", true);
            if (callback) {
                callback(editor);
            }

        },
        initVerticalWizard: function(element, submit, callback) {
            $("#" + element).steps({
              headerTag: "h6",
              bodyTag: "fieldset",
              transitionEffect: "fade",
              stepsOrientation: "vertical",
              enablePagination : false,
              enableAllSteps: false,
              titleTemplate: '#title#',
              labels: {
                  finish: submit
              },
              onFinished: function (event, currentIndex) {
                if (callback != null) {
                  callback();
                }
              }
            });

            $("#" + element).steps.setStep  = function (step) {
                var currentIndex = $(this).steps('getCurrentIndex');
                for(var i = 0; i < Math.abs(step - currentIndex); i++){
                    if(step > currentIndex) {
                        $(this).steps('next');
                    } else {
                        $(this).steps('previous');
                    }
                } 
            };
        },
        initWizard: function(element, submit, callback) {
            $("#" + element).steps({
              headerTag: "h6",
              bodyTag: "fieldset",
              transitionEffect: "fade",
              enablePagination : false,
              enableAllSteps: false,
              titleTemplate: '<span class="step">#index#</span> #title#',
              labels: {
                  finish: submit
              },
              onFinished: function (event, currentIndex) {
                if (callback != null) {
                  callback();
                }
              }
            });

            $("#" + element).steps.setStep  = function (step) {
                var currentIndex = $(this).steps('getCurrentIndex');
                for(var i = 0; i < Math.abs(step - currentIndex); i++){
                    if(step > currentIndex) {
                        $(this).steps('next');
                    } else {
                        $(this).steps('previous');
                    }
                } 
            };
        },
        initModalDatePicker: function(time, parent) {
            $('.datepicker').daterangepicker({
                parentEl: "#" + parent + " .modal-body",
                timePicker: time,
                singleDatePicker: true,
                showDropdowns: false,
                startDate: moment(),
                minDate: moment(),
                locale: {
                    format: 'YYYY-MM-DD HH:mm'
                }
            });
        },
        initTimezones: function(element) {
            var timezones = moment.tz.names();
            var html = '';
            for (var i = 0; i < timezones.length; i++) {
                html += '<option value=' + timezones[i] + '>' + timezones[i] + '</option>';
            }

            $("#" + element).html(html);
        },
        traverseWizard: function(element, page) {
            $("#" + element).steps("setStep", page);
        },
        htmlEncode : function (value) {
            return $('<div/>').text(value).html();
        },
        csvEncode : function (value) {
            if (value.includes('"') == true || value.includes(',') == true) {
                value = '"' + value.replaceAll(/"/g, '""') + '"';
            }

            return value;
        },
        htmlEncodeList: function (value) {
            var data = "";
            for (var i = 0; i < value.length; i++) {
                data += value[i];
                if (i != value.length - 1) {
                    data += ", ";
                }
            }

            return $('<div/>').text(data).html();
        },
        htmlDecode : function (value) {
            return $('<div/>').html(value).text();
        },
        getUrlParameterByName : function (name) {
            var el = document.createElement('a');
            el.href = window.location.href;
            if (el.pathname == "/home" && name == "dashboard") {
                return "Home";
            }

            if (el.pathname == "/home" && name == "dashboard") {
                return "Home";
            }

            url = window.location.href;
            name = name.replace(/[\[\]]/g, "\\$&");
            var regex = new RegExp("[?&]" + name + "(=([^&#]*)|&|#|$)"), results = regex.exec(url);
            if (!results) return null;
            if (!results[2]) return '';
            return decodeURIComponent(results[2].replace(/\+/g, " "));
        },
        getMetaTagByName : function (name) {
            if ($("meta[name='" + name + "']").attr("content") == null) {
                return null;
            }

            return PlatformUtils.htmlEncode($("meta[name='" + name + "']").attr("content"));
        },
        setPreview: function(element) {
            $("#show-preview").addClass("d-none");
            $("#no-preview").addClass("d-none");
            if (element != null && element != undefined) {
                $("#" + element).removeClass("d-none");
            }
        },
        showValidationError: function(elementName, message) {
            $('span').filter(".comment").empty();
            $('#' + elementName).closest(".field-error").append($('<span class="comment font-small-2 text-danger">' + message + '</span>'));
            setTimeout(function() {
                $('span').filter(".comment").remove()
            }, 4000);
        },
        copyToClipboard: function(id) {
            var copyText = document.getElementById(id);
            copyText.select();
            document.execCommand("copy");
        },
        copyTextToClipboard: function (text) {
            navigator.clipboard.writeText(text)
           .catch(err => console.error("Failed to copy: ", err));  
        },
        updateSource : function(source) {
            if (source == null) {
                return;
            }

            let buttonText = $(source).html();
            $(source).attr('disabled', '');
            $(source).attr('data-load-text', PlatformUtils.htmlEncode(buttonText));

            $(source).html('<span class="spinner-border" role="status" aria-hidden="true"></span>');
        },
        resetSource : function (source) {
            if (source == null) {
                return;
            }

            let buttonText = $(source).attr('data-load-text');
            if (buttonText == null || buttonText == undefined) {
                buttonText = '';
            }

            $(source).removeAttr('disabled');
            $(source).removeAttr('data-load-text');
            $(source).html(PlatformUtils.htmlDecode(buttonText));
        },
        prepareAjax: function() {
            $.ajaxPrefilter(function (options, originalOptions, jqXHR) {
                jqXHR.setRequestHeader('X-CSRF-Token', $("meta[name='_csrf']").attr("content"));
                jqXHR.setRequestHeader('Accept', "application/json");
            });
        },
        handleError: function (jqXHR) {
            if (jqXHR.status == 401) {
                $.removeCookie("username");
                location.reload();
            }
        },
        showPageData: function (element, showData) {
            if (showData == true) {
                $("#" + element + " .setup").show();
                $("#" + element + " .data").hide();
            } else {
                $("#" + element + " .setup").hide();
                $("#" + element + " .data").show();
            }
        },
        showError: function(source, message) {
            $('span').filter(".comment").empty();
            $(source).closest(".field-error").append($('<span class="comment font-small-2 text-danger">' + message + '</span>'));
            setTimeout(function() {
                $('span').filter(".comment").remove()
            }, 4000);
        },
        loadListInSelect : function(element, list, isSelected) {
            PlatformUtils.loadListInSelect2(element, list, isSelected);
        },
        loadListInSelect2 : function(element, list, isSelected) {
            $('#' + element).empty();
            if (isSelected == true) {
                $.each(list, function(i, item) {
                    $('#' + element).append($('<option>', {
                        value : item,
                        text : item,
                        selected : "selected"
                    }));
                });
            } else {
                $.each(list, function(i, item) {
                    $('#' + element).append($('<option>', {
                        value : item,
                        text : item
                    }));
                });
            }

            $('#' + element).trigger('change');
        },
        loadGroupListInSelect2: function (element, list, isSelected) {
            $('#' + element).empty();
            var selected;
            if (isSelected === true) {
                selected = "selected";
            }
            for (var key in obj) {
                $('#' + element).append('<optgroup label="' + key + '">');
                $.each(obj[key], function(i, item) {
                    $('#' + element).append($('<option>', {
                        value : item,
                        text : item,
                        selected : selected
                    }));
                });
            }
        },
        loadObjectInSelect2 : function(element, obj, isSelected, trigger) {
            $('#' + element).empty();
            if (isSelected == true) {
                $.each(obj, function(key, value) {
                    $('#' + element).append($('<option>', {
                        value : key,
                        text : value,
                        selected : "selected"
                    }));
                });
            } else {
                $.each(obj, function(key, value) {
                    $('#' + element).append($('<option>', {
                        value : key,
                        text : value
                    }));
                });
            }

            if (trigger !== false) {
                $('#' + element).trigger('change');
            }
        },
        loadObjectInSelect : function(element, obj, isSelected, trigger) {
            PlatformUtils.loadObjectInSelect2(element, obj, isSelected, trigger);
        },
        loadGroupObjectInSelect2: function (element, obj, isSelected) {
            $('#' + element).empty();
            var selected;
            if (isSelected === true) {
                selected = "selected";
            }
            for (var objKey in obj) {
                $('#' + element).append('<optgroup label="' + objKey + '">');
                $.each(obj[objKey], function(key, value) {
                    $('#' + element).append($('<option>', {
                        value : key,
                        text : value,
                        selected : selected
                    }));
                });
            }
        },
        boldValueSelect2: function (text, term) {
            var startString = '<span class="font-weight-bold">';
            var endString = text.replace(startString, '');
            var match = endString.toUpperCase().indexOf(term.toUpperCase());
            var $result = $('<span></span>');
            if (match < 0) {
              return $result.text(text);
            }

            var elementToReplace = endString.substr(match, term.length);
            var $match = '<span class="select2-rendered__match">' + endString.substring(match, match + term.length) + '</span>';
            text = startString + endString.replace(elementToReplace, $match);
            $result.append(text);
            return $result;
        },
        initSelect2DropDown : function(element, placeHolder, dropdownParent, enableTags, onChange) {
            $('#' + dropdownParent).on('shown.bs.modal', function() {
                $("#" + element).select2({
                    tags: enableTags,
                    placeholder: placeHolder,
                    dropdownParent: $("#" + dropdownParent),
                });

            });
            if (onChange != null && onChange != undefined) {
                $("#" + element).on('change', onChange);
            }
        },
        initSelect2 : function(element, placeHolder, enableTags, isCaseSensitive, onChange) {
            if (enableTags == true) {
                if (isCaseSensitive == true) {
                    $("#" + element).select2({
                        tags : true,
                        placeholder : placeHolder,
                        matcher: function(tag, data) {
                            if ($.trim(data.id) === $.trim(tag.term)) {
                                return false;
                            }

                            return true;
                        }
                    });
                } else {
                    $("#" + element).select2({
                        tags : true,
                        placeholder : placeHolder,
                    });
                }
            } else {
                $("#" + element).select2({
                    placeholder : placeHolder,
                    templateResult: function(item) {
                        if (item.loading || item.element.id.includes("group") == false) {
                            return item.text;
                        }
    
                        var term = '';
                        var $result = PlatformUtils.boldValueSelect2('<span class="font-weight-bold">' + item.text, term);
                        return $result;
    
                    }
                });
            }

            if (onChange != null && onChange != undefined) {
                $("#" + element).on('change', onChange);
            }
        },
        removeMultipleSpaces: function (element) {
            var data = $(element).val();
            if (Array.isArray(data) == true) {
                for (var i = 0; i < data.length; i++) {
                    data[i] = data[i].replace(/\s+/, ' ');
                }

                PlatformUtils.loadListInSelect2(element.attr("id"), data, true);
            } else {
                data = data.replace(/\s+/, ' ');
                $(element).val(data);
            }
        },
        hideError : function () {
            $('span').filter(".comment").empty();
        },
        getTrimmedValue : function(element) {
            if (Array.isArray($("#" + element).val()) == true) {
                return $("#" + element).val();
            }

            if ($("#" + element).val() == undefined || $("#" + element).val() == null) {
                return $("#" + element).val();
            }

            return $("#" + element).val().trim();
        },
        hideRowActions: function(source) {
            var td = $(source).closest("tr").children('td.actions');
            var elements = $(td).html();
            $(td).find(".bx").each(function () {
                $(this).remove();
            });

            $(td).append('<span class="spinner-border" role="status" aria-hidden="true"></span>');
            return elements;
        },
        resetNavLink: function(modalID){
            if (modalID == null || modalID == undefined) {
                modalID = "";
            } else {
                modalID = "#" + modalID;
            }

            $(modalID + " .nav-tabs").find('button.active').removeClass('active');
            $(modalID + " ul.nav-tabs li:first").find('button').addClass('active');
            $(modalID + ' .tab-content').find('div.active').removeClass('active');
            $(modalID + " div.tab-content div:first").addClass('active').addClass('show');
        },
        showRowActions: function(source, elements) {
            var td = $(source).closest("tr").children('td.actions');
            $(td).children().remove();
            $(td).append(elements);
        },
        adjustZoneTime: function (timestamp, timeZone) {
           var value = timestamp - moment.tz(moment.tz.guess()).utcOffset() * 60 * 1000;
           return value + moment.tz(timeZone).utcOffset() * 60 * 1000;
        },
        populateTable: function(tableName, data) {
            var tableData = '';
            var list;
            if (data != undefined && data != null) {
                list = data;
            }

            if (list == undefined || list == null) {
                list = [];
            }

            for (var i = 0; i < list.length; i++) {
                tableData += PlatformUtils.createTableRow(list[i]["key"], list[i]["value"], list[i]["bold"]);
            }

            $("#" + tableName + " tbody").html("");
            $("#" + tableName + " tbody").html(tableData);
        },
        createTableRow: function(key, value, bold) {
            var row = '<tr class="w-100">';
            if (key == undefined || key == null) {
                row += '<td class="text-wrap w-20">--</td>';
            } else {
                row += '<td class="text-wrap w-20" style="word-wrap: anywhere;">' + PlatformUtils.htmlEncode(key) + '</td>';
            }

            if (value == undefined || value == null || value === "") {
                row += '<td class="text-wrap w-80">--</td>';
            } else {
                if (bold == true) {
                    row += '<td class="text-wrap w-80" style="word-wrap: anywhere;"><b>' + PlatformUtils.htmlEncode(value) + '</b></td>';
                } else {
                    row += '<td class="text-wrap w-80" style="word-wrap: anywhere;">' + PlatformUtils.htmlEncode(value) + '</td>';
                }
            }

            row += '</tr>';
            return row;
        },
        initTogglePassword: function(element, toggleId) {
            $("#" + toggleId).click(function() {
                if ($("#" + element).attr('type') === 'password') {
                    $("#" + element).attr('type', 'text');
                    $("#" + toggleId).html('<i class="bx bx-show"></i>');
                } else {
                    $("#" + element).attr('type', 'password');
                    $("#" + toggleId).html('<i class="bx bx-hide"></i>');
                }
            });
        },
        setDate: function(element, time) {
            $("#" + element).val(moment(time).format('YYYY-MM-DD'));
        },
        initDateRangeLimit: function(element, minDate, maxDate) {
            if (minDate != null && minDate != undefined) {
                $("#" + element).attr("min", moment(minDate).format('YYYY-MM-DD'));
            }

            if (maxDate != null && maxDate != undefined) {
                $("#" + element).attr("max", moment(maxDate).format('YYYY-MM-DD'));
            }
        },
        downloadFile: function (content, options, filename) {
              var blob = new Blob(content, options);
              var downloadLink = document.createElement("a");
              var url = URL.createObjectURL(blob);
              downloadLink.setAttribute("href", url);
              downloadLink.setAttribute("download", filename);
              document.body.appendChild(downloadLink);
              downloadLink.click(); 
              document.body.removeChild(downloadLink); 
              URL.revokeObjectURL(url); 
        },
        checkNullElement: function(element){
            let value = PlatformUtils.getTrimmedValue(element);
            return PlatformUtils.checkNull(value);
        },
        checkNull: function(value) {
            if (value == null || value == undefined || value == '') {
                return true;
            } else {
                return false;
            }
        },
        getQueryParam : function (value) {
            var params = new URLSearchParams(window.location.search);
            return params.get(value);
        }
    }
}();

jQuery(document).ready(function() {
    PlatformUtils.init();
});

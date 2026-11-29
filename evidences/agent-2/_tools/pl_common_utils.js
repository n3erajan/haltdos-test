var CommonUtils = function() {
    const DATE_TIME_FORMAT = "DD-MM-YYYY HH:mm:ss zz";
    var isoCountries = {
            'AF' : 'Afghanistan',
            'AX' : 'Aland Islands',
            'AL' : 'Albania',
            'DZ' : 'Algeria',
            'AS' : 'American Samoa',
            'AD' : 'Andorra',
            'AO' : 'Angola',
            'AI' : 'Anguilla',
            'AQ' : 'Antarctica',
            'AG' : 'Antigua And Barbuda',
            'AR' : 'Argentina',
            'AM' : 'Armenia',
            'AW' : 'Aruba',
            'AU' : 'Australia',
            'AT' : 'Austria',
            'AZ' : 'Azerbaijan',
            'BS' : 'Bahamas',
            'BH' : 'Bahrain',
            'BD' : 'Bangladesh',
            'BB' : 'Barbados',
            'BY' : 'Belarus',
            'BE' : 'Belgium',
            'BZ' : 'Belize',
            'BJ' : 'Benin',
            'BM' : 'Bermuda',
            'BT' : 'Bhutan',
            'BO' : 'Bolivia',
            'BA' : 'Bosnia And Herzegovina',
            'BW' : 'Botswana',
            'BV' : 'Bouvet Island',
            'BR' : 'Brazil',
            'IO' : 'British Indian Ocean Territory',
            'BN' : 'Brunei Darussalam',
            'BG' : 'Bulgaria',
            'BF' : 'Burkina Faso',
            'BI' : 'Burundi',
            'KH' : 'Cambodia',
            'CM' : 'Cameroon',
            'CA' : 'Canada',
            'CV' : 'Cape Verde',
            'KY' : 'Cayman Islands',
            'CF' : 'Central African Republic',
            'TD' : 'Chad',
            'CL' : 'Chile',
            'CN' : 'China',
            'CX' : 'Christmas Island',
            'CC' : 'Cocos (Keeling) Islands',
            'CO' : 'Colombia',
            'KM' : 'Comoros',
            'CG' : 'Congo',
            'CD' : 'Congo, Democratic Republic',
            'CK' : 'Cook Islands',
            'CR' : 'Costa Rica',
            'CI' : 'Cote D\'Ivoire',
            'HR' : 'Croatia',
            'CU' : 'Cuba',
            'CY' : 'Cyprus',
            'CZ' : 'Czech Republic',
            'DK' : 'Denmark',
            'DJ' : 'Djibouti',
            'DM' : 'Dominica',
            'DO' : 'Dominican Republic',
            'EC' : 'Ecuador',
            'EG' : 'Egypt',
            'SV' : 'El Salvador',
            'GQ' : 'Equatorial Guinea',
            'ER' : 'Eritrea',
            'EE' : 'Estonia',
            'ET' : 'Ethiopia',
            'FK' : 'Falkland Islands (Malvinas)',
            'FO' : 'Faroe Islands',
            'FJ' : 'Fiji',
            'FI' : 'Finland',
            'FR' : 'France',
            'GF' : 'French Guiana',
            'PF' : 'French Polynesia',
            'TF' : 'French Southern Territories',
            'GA' : 'Gabon',
            'GM' : 'Gambia',
            'GE' : 'Georgia',
            'DE' : 'Germany',
            'GH' : 'Ghana',
            'GI' : 'Gibraltar',
            'GR' : 'Greece',
            'GL' : 'Greenland',
            'GD' : 'Grenada',
            'GP' : 'Guadeloupe',
            'GU' : 'Guam',
            'GT' : 'Guatemala',
            'GG' : 'Guernsey',
            'GN' : 'Guinea',
            'GW' : 'Guinea-Bissau',
            'GY' : 'Guyana',
            'HT' : 'Haiti',
            'HM' : 'Heard Island & Mcdonald Islands',
            'VA' : 'Holy See (Vatican City State)',
            'HN' : 'Honduras',
            'HK' : 'Hong Kong',
            'HU' : 'Hungary',
            'IS' : 'Iceland',
            'IN' : 'India',
            'ID' : 'Indonesia',
            'IR' : 'Iran, Islamic Republic Of',
            'IQ' : 'Iraq',
            'IE' : 'Ireland',
            'IM' : 'Isle Of Man',
            'IL' : 'Israel',
            'IT' : 'Italy',
            'JM' : 'Jamaica',
            'JP' : 'Japan',
            'JE' : 'Jersey',
            'JO' : 'Jordan',
            'KZ' : 'Kazakhstan',
            'KE' : 'Kenya',
            'KI' : 'Kiribati',
            'KR' : 'Korea',
            'KW' : 'Kuwait',
            'KG' : 'Kyrgyzstan',
            'LA' : 'Lao People\'s Democratic Republic',
            'LV' : 'Latvia',
            'LB' : 'Lebanon',
            'LS' : 'Lesotho',
            'LR' : 'Liberia',
            'LY' : 'Libyan Arab Jamahiriya',
            'LI' : 'Liechtenstein',
            'LT' : 'Lithuania',
            'LU' : 'Luxembourg',
            'MO' : 'Macao',
            'MK' : 'Macedonia',
            'MG' : 'Madagascar',
            'MW' : 'Malawi',
            'MY' : 'Malaysia',
            'MV' : 'Maldives',
            'ML' : 'Mali',
            'MT' : 'Malta',
            'MH' : 'Marshall Islands',
            'MQ' : 'Martinique',
            'MR' : 'Mauritania',
            'MU' : 'Mauritius',
            'YT' : 'Mayotte',
            'MX' : 'Mexico',
            'FM' : 'Micronesia, Federated States Of',
            'MD' : 'Moldova',
            'MC' : 'Monaco',
            'MN' : 'Mongolia',
            'ME' : 'Montenegro',
            'MS' : 'Montserrat',
            'MA' : 'Morocco',
            'MZ' : 'Mozambique',
            'MM' : 'Myanmar',
            'NA' : 'Namibia',
            'NR' : 'Nauru',
            'NP' : 'Nepal',
            'NL' : 'Netherlands',
            'AN' : 'Netherlands Antilles',
            'NC' : 'New Caledonia',
            'NZ' : 'New Zealand',
            'NI' : 'Nicaragua',
            'NE' : 'Niger',
            'NG' : 'Nigeria',
            'NU' : 'Niue',
            'NF' : 'Norfolk Island',
            'MP' : 'Northern Mariana Islands',
            'NO' : 'Norway',
            'OM' : 'Oman',
            'PK' : 'Pakistan',
            'PW' : 'Palau',
            'PS' : 'Palestinian Territory, Occupied',
            'PA' : 'Panama',
            'PG' : 'Papua New Guinea',
            'PY' : 'Paraguay',
            'PE' : 'Peru',
            'PH' : 'Philippines',
            'PN' : 'Pitcairn',
            'PL' : 'Poland',
            'PT' : 'Portugal',
            'PR' : 'Puerto Rico',
            'QA' : 'Qatar',
            'RE' : 'Reunion',
            'RO' : 'Romania',
            'RU' : 'Russian Federation',
            'RW' : 'Rwanda',
            'BL' : 'Saint Barthelemy',
            'SH' : 'Saint Helena',
            'KN' : 'Saint Kitts And Nevis',
            'LC' : 'Saint Lucia',
            'MF' : 'Saint Martin',
            'PM' : 'Saint Pierre And Miquelon',
            'VC' : 'Saint Vincent And Grenadines',
            'WS' : 'Samoa',
            'SM' : 'San Marino',
            'ST' : 'Sao Tome And Principe',
            'SA' : 'Saudi Arabia',
            'SN' : 'Senegal',
            'RS' : 'Serbia',
            'SC' : 'Seychelles',
            'SL' : 'Sierra Leone',
            'SG' : 'Singapore',
            'SK' : 'Slovakia',
            'SI' : 'Slovenia',
            'SB' : 'Solomon Islands',
            'SO' : 'Somalia',
            'ZA' : 'South Africa',
            'GS' : 'South Georgia And Sandwich Isl.',
            'ES' : 'Spain',
            'LK' : 'Sri Lanka',
            'SD' : 'Sudan',
            'SR' : 'Suriname',
            'SJ' : 'Svalbard And Jan Mayen',
            'SZ' : 'Swaziland',
            'SE' : 'Sweden',
            'CH' : 'Switzerland',
            'SY' : 'Syrian Arab Republic',
            'TW' : 'Taiwan',
            'TJ' : 'Tajikistan',
            'TZ' : 'Tanzania',
            'TH' : 'Thailand',
            'TL' : 'Timor-Leste',
            'TG' : 'Togo',
            'TK' : 'Tokelau',
            'TO' : 'Tonga',
            'TT' : 'Trinidad And Tobago',
            'TN' : 'Tunisia',
            'TR' : 'Turkey',
            'TM' : 'Turkmenistan',
            'TC' : 'Turks And Caicos Islands',
            'TV' : 'Tuvalu',
            'UG' : 'Uganda',
            'UA' : 'Ukraine',
            'AE' : 'United Arab Emirates',
            'GB' : 'United Kingdom',
            'US' : 'United States',
            'UM' : 'United States Outlying Islands',
            'UY' : 'Uruguay',
            'UZ' : 'Uzbekistan',
            'VU' : 'Vanuatu',
            'VE' : 'Venezuela',
            'VN' : 'Viet Nam',
            'VG' : 'Virgin Islands, British',
            'VI' : 'Virgin Islands, U.S.',
            'WF' : 'Wallis And Futuna',
            'EH' : 'Western Sahara',
            'YE' : 'Yemen',
            'ZM' : 'Zambia',
            'ZW' : 'Zimbabwe',
            'SS' : 'South Sudan'
    };

    var parseToNumber = function (value) {
            if (value == null || value == undefined || value == "" || isNaN(value) == true) {
                value = 0;
            }

            return parseFloat(value);
    }
    return {
        parseToNumber: parseToNumber,
        isTrue: function (val) {
            return val === true || val === "true";
        },
        getCountryName: function (countryCode) {
            if (isoCountries.hasOwnProperty(countryCode)) {
                return isoCountries[countryCode];
            } else {
                return "Unknown";
            }
        },
        clone : function (obj){
            if(obj == null || typeof(obj) != 'object') {
                return obj;
            }

            var temp = new obj.constructor(); 
            for(var key in obj) {
                temp[key] = CommonUtils.clone(obj[key]);
            }

            return temp;
        },
        readableSize: function readableSize(b, precision, isBytes) {
            if (precision == null || precision == undefined) {
                precision = 0;
            }

            b =  parseInt(b);
            var thresh = 1000;
            if (Math.abs(b) == 0) {
                return [0, ""];
            }

            if(Math.abs(b) < thresh) {
                return isBytes? [b.toFixed(precision), "Bytes"] : [b.toFixed(precision), ""];
            }

            var units = ['K','M','G','T','P'];

            var u = -1;
            do {
                b /= thresh;
                ++u;
            } while(Math.abs(b) >= thresh && u < units.length - 1);

            // This is done because common function used everywhere
            if (isBytes != undefined && isBytes != null && isBytes == true) {
                return [b.toFixed(precision), units[u] + "B"];
            }

            return [b.toFixed(precision), units[u]];
        },
        padNumber : function (num, size) {
            var s = num+"";
            while (s.length < size) s = "0" + s;
            return s;
        },
        bytesToSize : function (bytes) {
            var sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
            if (bytes == 0) return '0 Byte';
            var i = parseInt(Math.floor(Math.log(bytes) / Math.log(1024)));
            return Math.round(bytes / Math.pow(1024, i), 2) + ' ' + sizes[i];
        },
        prettifyNumber: function (value) {
            var thousand = 1000;
            var million = 1000000;
            value = parseToNumber(value);
            if (value < thousand) {
                return String(value);   
            }

            if (value >= thousand && value <= 1000000) {
                return  Math.round(value/thousand) + 'k';   
            }

            if (value >= million && value <= billion) {
                return Math.round(value/million) + 'M';   
            }
        },
        extractServerPort: function (str) {
            var index = str.lastIndexOf(':');
            var server = [];
            server[0] = str.substring(0,index);
            server[1] = str.substring(index + 1);
            return server;
        },
        extractPortRange: function (str) {
            if (str === undefined || str === null) {
                return null;
            }
            
            let values = str.split("-");
            if (values.length !== 2) {
                return null;
            }
            
            let startPort = parseInt(values[0]);
            let endPort = parseInt(values[1]);
            if (startPort === "" || isNaN(startPort) === true ||
                endPort === "" || isNaN(endPort) === true) {
                return null;
            }

            let portRange = { start: startPort, end: endPort};
            return portRange;
        },
        updateBandwidthMetrics : function(value) {
            let data = {};
            data.value = parseToNumber(value);
            data.metric = "Bytes";
            if (data.value > 1024) {
                data.value = (data.value / 1024).toFixed(0);
                data.metric = "Kilo Bytes";
            }

            if (data.value > 1024) {
                data.value = (data.value / 1024).toFixed(0);
                data.metric = "Mega Bytes";
            }

            if (data.value > 1024) {
                data.value = (data.value / 1024).toFixed(0);
                data.metric = "Giga Bytes";
            }

            if (data.value > 1024) {
                data.value = (data.value / 1024).toFixed(0);
                data.metric = "Tera Bytes";
            }
            return data;
        },
        getReadableBandwidth: function(value) {
            value = Math.round(parseToNumber(value));
            let metric = 'b';
            if (value < 1024) {
                return value.toFixed(1) + " " + metric;
            } else {
                value = (value / 1024)
                metric = 'Kb';
            }

            if (value < 1024) {
                return value.toFixed(1) + " " + metric;
            } else {
                value = (value / 1024)
                metric = 'Mb';
            }

            if (value < 1024) {
                return value.toFixed(1) + " " + metric;
            } else {
                value = (value / 1024)
                metric = 'Gb';
            }

            if (value < 1024) {
                return value.toFixed(1) + " " + metric;
            }

            value = (value / 1024)
            metric = 'Tb';
            return value.toFixed(1) + " " + metric;
        },
        getReadableUsage: function(value) {
            value = Math.round(parseToNumber(value));
            let metric = 'B';
            if (value < 1024) {
                return value.toFixed(1) + " " + metric;
            } else {
                value = (value / 1024)
                metric = 'KB';
            }

            if (value < 1024) {
                return value.toFixed(1) + " " + metric;
            } else {
                value = (value / 1024)
                metric = 'MB';
            }

            if (value < 1024) {
                return value.toFixed(1) + " " + metric;
            } else {
                value = (value / 1024)
                metric = 'GB';
            }

            if (value < 1024) {
                return value.toFixed(1) + " " + metric;
            }

            value = (value / 1024)
            metric = 'TB';
            return value.toFixed(1) + " " + metric;
        },
        getReadableCount: function(value) {
            value = parseInt(parseToNumber(value));
            let metric = '';
            if (value < 1000) {
                return value.toFixed(0);
            } else {
                value = (value / 1000)
                metric = 'K';
            }

            if (value < 1000) {
                return value.toFixed(1) + " " + metric;
            } else {
                value = (value / 1000)
                metric = 'M';
            }

            if (value < 1000) {
                return value.toFixed(1) + " " + metric;
            } else {
                value = (value / 1000)
                metric = 'B';
            }

            if (value < 1024) {
                return value.toFixed(1) + " " + metric;
            }

            value = (value / 1000)
            metric = 'T';
            return value.toFixed(1) + " " + metric;
        },
        getReadableTime: function(value) {
            value = parseToNumber(value);
            let metric = 'sec';
            if (value < 60) {
                return value.toFixed(0) + " " + metric;
            } else {
                value = (value / 60)
                metric = 'min';
            }

            if (value < 60) {
                return value.toFixed(0) + " " + metric;
            } else {
                value = (value / 60)
                metric = 'hr';
            }

            return value.toFixed(0) + " " + metric;
        },
        getReadableTimefromISO: function(value) {
            const date = new Date(value);

            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            const hours = String(date.getHours()).padStart(2, '0');
            const minutes = String(date.getMinutes()).padStart(2, '0');

            return `${year}-${month}-${day} ${hours}:${minutes}`;
        },
        getReadableData: function(seriesData, TRANSFORMATION) {
            var data = [];
            if (TRANSFORMATION === "BINARY") {
                for(let i = 0; i < seriesData.length; i++) {
                }

            } else if (TRANSFORMATION === "USAGE"){
                for(let i = 0; i < seriesData.length; i++) {
                    data.push(CommonUtils.getReadableUsage(seriesData[i]))
                }

            } else if (TRANSFORMATION === "BANDWIDTH"){
                for(let i = 0; i < seriesData.length; i++) {
                    data.push(CommonUtils.getReadableBandwidth(seriesData[i]))
                }

            } else if (TRANSFORMATION === "COUNT"){
                for(let i = 0; i < seriesData.length; i++) {
                    data.push(CommonUtils.getReadableCount(seriesData[i]))
                }

            }

            return data;
        },
        sum: function(data) {
            let value = data.reduce((val, a) => val + a, 0);
            return value;
        },
        avg: function(data) {
            let total = CommonUtils.sum(data);
            var avg = total/data.length;
            return avg;
        },
        getFormattedDateAndTime: function(time, timezone, dateFormat) {
            time = parseInt(time);
            if (isNaN(time) == true) {
                return '';
            }

            if (timezone == null || timezone == undefined) {
                timezone = moment.tz.guess();
            } else if (moment.tz.zone(timezone) == null) {
                return '';
            }

            if (dateFormat == null || dateFormat == undefined || dateFormat == "") {
                dateFormat = DATE_TIME_FORMAT;
            }

            return moment(time).tz(timezone).format(dateFormat);
        },
        isTrue: function(val) {
            if (val === true || val === "true") {
                return true;
            }

            return false;
        },
        copyToClipboard: function(textToCopy) {
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(textToCopy);
            } else {
                const textArea = document.createElement("textarea");
                textArea.value = textToCopy;
                textArea.style.position = "absolute";
                textArea.style.left = "-999999px";
                document.body.prepend(textArea);
                textArea.select();
                try {
                    document.execCommand('copy');
                } catch (error) {
                    console.error(error);
                } finally {
                    textArea.remove();
                }
            }
        },
        getRandomIntInclusive(min, max) {
            const minCeiled = Math.ceil(min);
            const maxFloored = Math.floor(max);
            return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
        }
    }

}();

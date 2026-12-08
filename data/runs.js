/* Журнал синхронизаций. Собирается автоматически, руками не править. */
window.DASHBOARD_RUNS = {
  "schemaVersion": 1,
  "updatedAt": "2026-12-08T02:17:02Z",
  "integrations": [
    {
      "id": "amazon-economics",
      "name": "Amazon SP-API · Data Kiosk",
      "cron": "10 */5 * * *",
      "every": "PT5H",
      "repo": "amazon-sp-api-integration"
    }
  ],
  "runs": [
    {
      "id": "47965846366",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-12-08T01:50:02Z",
      "finishedAt": "2026-12-08T02:17:02Z",
      "durationSec": 1620,
      "period": {
        "from": "2026-01-01",
        "to": "2026-12-07"
      },
      "coverage": {
        "expectedDays": 341,
        "coveredDays": 341,
        "percent": 100.0,
        "rows": 3069,
        "feeRows": 17860,
        "productRows": 30450
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 98,
          "detail": "207 669 строк, 121 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 23,
          "detail": "8,1 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 19,
          "detail": "10,1 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "failed",
          "durationSec": 614,
          "detail": "Отчёт B072PPT9V3 B0DMTJXH9W B0854MW97N B07JZCWJMW B07PPXKJPQ B0DJ1DGY6J B0F63Q4BLX B0933B1NKB B0DMTMHVK4 B0FVG9MZR8 B0DNT4FNZ9 B0933F6ZWD B08NCRRM6M B0FNX21TZF B0F79C4Y9C B0GGJ6VRCQ B0DNTPCLRN B0933DBFMS за 2026-11-29..2026-12-05 не собрался за отведённое время"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 854,
          "detail": "позиций 27, единиц за порогом 897"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 623 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/47965846366"
    },
    {
      "id": "47775139130",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-12-07T07:50:39Z",
      "finishedAt": "2026-12-07T08:07:10Z",
      "durationSec": 991,
      "period": {
        "from": "2026-01-01",
        "to": "2026-12-06"
      },
      "coverage": {
        "expectedDays": 340,
        "coveredDays": 340,
        "percent": 100.0,
        "rows": 3060,
        "feeRows": 17808,
        "productRows": 29841
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 95,
          "detail": "207 060 строк, 121 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 53,
          "detail": "8,0 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,4 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 45,
          "detail": "10,0 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 109,
          "detail": "10,4 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 672,
          "detail": "позиций 27, единиц за порогом 904"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,4 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 686 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/47775139130"
    },
    {
      "id": "47697067258",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-12-06T20:21:00Z",
      "finishedAt": "2026-12-06T20:37:29Z",
      "durationSec": 989,
      "period": {
        "from": "2026-01-01",
        "to": "2026-12-05"
      },
      "coverage": {
        "expectedDays": 339,
        "coveredDays": 339,
        "percent": 100.0,
        "rows": 3051,
        "feeRows": 17786,
        "productRows": 29841
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "206 451 строк, 120 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 52,
          "detail": "7,9 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,4 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 46,
          "detail": "10,0 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 162,
          "detail": "10,4 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 614,
          "detail": "позиций 27, единиц за порогом 908"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,4 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 685 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/47697067258"
    },
    {
      "id": "47621996430",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-12-06T07:16:05Z",
      "finishedAt": "2026-12-06T07:34:23Z",
      "durationSec": 1098,
      "period": {
        "from": "2026-01-01",
        "to": "2026-12-05"
      },
      "coverage": {
        "expectedDays": 339,
        "coveredDays": 339,
        "percent": 100.0,
        "rows": 3051,
        "feeRows": 17757,
        "productRows": 29841
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 125,
          "detail": "206 451 строк, 120 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 28,
          "detail": "7,9 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,4 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 26,
          "detail": "10,0 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 131,
          "detail": "10,4 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 763,
          "detail": "позиций 27, единиц за порогом 908"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,4 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 684 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/47621996430"
    },
    {
      "id": "47564730421",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-12-05T20:19:39Z",
      "finishedAt": "2026-12-05T20:34:59Z",
      "durationSec": 920,
      "period": {
        "from": "2026-01-01",
        "to": "2026-12-04"
      },
      "coverage": {
        "expectedDays": 338,
        "coveredDays": 338,
        "percent": 100.0,
        "rows": 3042,
        "feeRows": 17754,
        "productRows": 29841
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "205 842 строк, 120 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 34,
          "detail": "7,9 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,3 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 29,
          "detail": "10,0 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 133,
          "detail": "10,4 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 615,
          "detail": "позиций 27, единиц за порогом 916"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,4 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 684 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/47564730421"
    },
    {
      "id": "47494230892",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-12-05T07:28:41Z",
      "finishedAt": "2026-12-05T07:51:56Z",
      "durationSec": 1395,
      "period": {
        "from": "2026-01-01",
        "to": "2026-12-04"
      },
      "coverage": {
        "expectedDays": 338,
        "coveredDays": 338,
        "percent": 100.0,
        "rows": 3042,
        "feeRows": 17699,
        "productRows": 29841
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 125,
          "detail": "205 842 строк, 120 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 53,
          "detail": "7,9 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,3 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 46,
          "detail": "10,0 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 119,
          "detail": "10,4 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 1034,
          "detail": "позиций 27, единиц за порогом 916"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,4 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 682 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/47494230892"
    },
    {
      "id": "47343505668",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-12-04T13:24:52Z",
      "finishedAt": "2026-12-04T13:44:49Z",
      "durationSec": 1197,
      "period": {
        "from": "2026-01-01",
        "to": "2026-12-03"
      },
      "coverage": {
        "expectedDays": 337,
        "coveredDays": 337,
        "percent": 100.0,
        "rows": 3033,
        "feeRows": 17559,
        "productRows": 29841
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 95,
          "detail": "205 233 строк, 119 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 54,
          "detail": "7,9 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,3 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 47,
          "detail": "10,0 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 283,
          "detail": "10,4 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 702,
          "detail": "позиций 27, единиц за порогом 929"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,4 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 681 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/47343505668"
    },
    {
      "id": "47132938501",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-12-03T14:58:38Z",
      "finishedAt": "2026-12-03T15:15:52Z",
      "durationSec": 1034,
      "period": {
        "from": "2026-01-01",
        "to": "2026-12-02"
      },
      "coverage": {
        "expectedDays": 336,
        "coveredDays": 336,
        "percent": 100.0,
        "rows": 3024,
        "feeRows": 17491,
        "productRows": 29792
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 95,
          "detail": "204 288 строк, 119 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 53,
          "detail": "7,9 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,3 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 46,
          "detail": "10,0 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 151,
          "detail": "10,4 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 671,
          "detail": "позиций 27, единиц за порогом 936"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,4 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 678 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/47132938501"
    },
    {
      "id": "46863941928",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-12-02T10:42:55Z",
      "finishedAt": "2026-12-02T11:18:49Z",
      "durationSec": 2154,
      "period": {
        "from": "2026-01-01",
        "to": "2026-12-01"
      },
      "coverage": {
        "expectedDays": 335,
        "coveredDays": 335,
        "percent": 100.0,
        "rows": 3015,
        "feeRows": 17455,
        "productRows": 29792
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "203 680 строк, 119 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 35,
          "detail": "7,9 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,3 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 32,
          "detail": "10,0 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 304,
          "detail": "10,4 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 1670,
          "detail": "позиций 27, единиц за порогом 950"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,4 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 677 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/46863941928"
    },
    {
      "id": "46556198075",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-12-01T01:48:11Z",
      "finishedAt": "2026-12-01T02:18:12Z",
      "durationSec": 1801,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-30"
      },
      "coverage": {
        "expectedDays": 334,
        "coveredDays": 334,
        "percent": 100.0,
        "rows": 3006,
        "feeRows": 17384,
        "productRows": 29694
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 126,
          "detail": "202 404 строк, 118 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 52,
          "detail": "7,9 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,3 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 44,
          "detail": "9,9 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "failed",
          "durationSec": 614,
          "detail": "Отчёт B072PPT9V3 B0DMTJXH9W B0854MW97N B07JZCWJMW B07PPXKJPQ B0DJ1DGY6J B0F63Q4BLX B0933B1NKB B0DMTMHVK4 B0FVG9MZR8 B0DNT4FNZ9 B0933F6ZWD B08NCRRM6M B0FNX21TZF B0F79C4Y9C B0GGJ6VRCQ B0DNTPCLRN B0933DBFMS за 2026-11-22..2026-11-28 не собрался за отведённое время"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 946,
          "detail": "позиций 27, единиц за порогом 974"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,9 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 593 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/46556198075"
    },
    {
      "id": "46377645808",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-30T07:57:02Z",
      "finishedAt": "2026-11-30T08:16:50Z",
      "durationSec": 1188,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-29"
      },
      "coverage": {
        "expectedDays": 333,
        "coveredDays": 333,
        "percent": 100.0,
        "rows": 2997,
        "feeRows": 17355,
        "productRows": 29088
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "201 798 строк, 118 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 52,
          "detail": "7,8 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 45,
          "detail": "9,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 122,
          "detail": "10,2 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 857,
          "detail": "позиций 27, единиц за порогом 984"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 658 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/46377645808"
    },
    {
      "id": "46306289715",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-29T20:24:08Z",
      "finishedAt": "2026-11-29T20:40:43Z",
      "durationSec": 995,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-28"
      },
      "coverage": {
        "expectedDays": 332,
        "coveredDays": 332,
        "percent": 100.0,
        "rows": 2988,
        "feeRows": 17348,
        "productRows": 29088
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 126,
          "detail": "201 192 строк, 117 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 54,
          "detail": "7,8 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 45,
          "detail": "9,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 111,
          "detail": "10,2 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 641,
          "detail": "позиций 27, единиц за порогом 987"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 658 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/46306289715"
    },
    {
      "id": "46236622440",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-29T07:08:38Z",
      "finishedAt": "2026-11-29T07:25:29Z",
      "durationSec": 1011,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-28"
      },
      "coverage": {
        "expectedDays": 332,
        "coveredDays": 332,
        "percent": 100.0,
        "rows": 2988,
        "feeRows": 17320,
        "productRows": 29088
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "201 192 строк, 117 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 22,
          "detail": "7,8 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 19,
          "detail": "9,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 183,
          "detail": "10,2 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 675,
          "detail": "позиций 27, единиц за порогом 987"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 657 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/46236622440"
    },
    {
      "id": "46183563423",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-28T19:54:15Z",
      "finishedAt": "2026-11-28T20:09:23Z",
      "durationSec": 908,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-27"
      },
      "coverage": {
        "expectedDays": 331,
        "coveredDays": 331,
        "percent": 100.0,
        "rows": 2979,
        "feeRows": 17316,
        "productRows": 29088
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "200 586 строк, 117 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 36,
          "detail": "7,7 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 30,
          "detail": "9,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 119,
          "detail": "10,2 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 611,
          "detail": "позиций 27, единиц за порогом 997"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 657 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/46183563423"
    },
    {
      "id": "46121788954",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-28T07:34:00Z",
      "finishedAt": "2026-11-28T07:48:49Z",
      "durationSec": 889,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-27"
      },
      "coverage": {
        "expectedDays": 331,
        "coveredDays": 331,
        "percent": 100.0,
        "rows": 3310,
        "feeRows": 18102,
        "productRows": 30864
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "212 833 строк, 123 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 28,
          "detail": "8,2 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,6 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 22,
          "detail": "10,4 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 119,
          "detail": "10,7 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 610,
          "detail": "позиций 27, единиц за порогом 997"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 715 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/46121788954"
    },
    {
      "id": "46067861040",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-27T21:04:33Z",
      "finishedAt": "2026-11-27T21:19:54Z",
      "durationSec": 921,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-26"
      },
      "coverage": {
        "expectedDays": 330,
        "coveredDays": 330,
        "percent": 100.0,
        "rows": 3300,
        "feeRows": 18081,
        "productRows": 30864
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "212 190 строк, 122 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 38,
          "detail": "8,2 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,6 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 31,
          "detail": "10,4 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 129,
          "detail": "10,7 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 610,
          "detail": "позиций 27, единиц за порогом 1004"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 715 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/46067861040"
    },
    {
      "id": "45963462706",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-27T08:09:08Z",
      "finishedAt": "2026-11-27T08:25:59Z",
      "durationSec": 1011,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-26"
      },
      "coverage": {
        "expectedDays": 330,
        "coveredDays": 330,
        "percent": 100.0,
        "rows": 3300,
        "feeRows": 18038,
        "productRows": 30864
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "212 190 строк, 122 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 56,
          "detail": "8,2 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,6 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 50,
          "detail": "10,4 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 120,
          "detail": "10,7 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 673,
          "detail": "позиций 27, единиц за порогом 1004"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 714 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/45963462706"
    },
    {
      "id": "45897847394",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-26T21:23:53Z",
      "finishedAt": "2026-11-26T21:40:46Z",
      "durationSec": 1013,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-25"
      },
      "coverage": {
        "expectedDays": 329,
        "coveredDays": 329,
        "percent": 100.0,
        "rows": 3290,
        "feeRows": 18020,
        "productRows": 30864
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 126,
          "detail": "211 547 строк, 122 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 46,
          "detail": "8,2 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,6 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 40,
          "detail": "10,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 172,
          "detail": "10,7 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 614,
          "detail": "позиций 27, единиц за порогом 1018"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 713 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/45897847394"
    },
    {
      "id": "45779827239",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-26T08:02:25Z",
      "finishedAt": "2026-11-26T08:17:41Z",
      "durationSec": 916,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-25"
      },
      "coverage": {
        "expectedDays": 329,
        "coveredDays": 329,
        "percent": 100.0,
        "rows": 3290,
        "feeRows": 17984,
        "productRows": 30816
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 126,
          "detail": "211 218 строк, 122 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 24,
          "detail": "8,2 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,6 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 20,
          "detail": "10,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 121,
          "detail": "10,7 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 612,
          "detail": "позиций 27, единиц за порогом 1018"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,7 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 709 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/45779827239"
    },
    {
      "id": "45705630762",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-25T21:34:50Z",
      "finishedAt": "2026-11-25T21:50:55Z",
      "durationSec": 965,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-24"
      },
      "coverage": {
        "expectedDays": 328,
        "coveredDays": 328,
        "percent": 100.0,
        "rows": 3280,
        "feeRows": 17952,
        "productRows": 30816
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 126,
          "detail": "210 576 строк, 121 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 55,
          "detail": "8,2 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,6 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 47,
          "detail": "10,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 109,
          "detail": "10,7 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 611,
          "detail": "позиций 27, единиц за порогом 1020"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,7 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 3,
          "detail": "1 709 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/45705630762"
    },
    {
      "id": "45574845298",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-25T08:16:33Z",
      "finishedAt": "2026-11-25T08:33:10Z",
      "durationSec": 997,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-24"
      },
      "coverage": {
        "expectedDays": 328,
        "coveredDays": 328,
        "percent": 100.0,
        "rows": 3280,
        "feeRows": 17917,
        "productRows": 30816
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "210 576 строк, 121 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 34,
          "detail": "8,2 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,6 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 29,
          "detail": "10,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 120,
          "detail": "10,7 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 702,
          "detail": "позиций 27, единиц за порогом 300"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,7 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 706 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/45574845298"
    },
    {
      "id": "45499631322",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-24T22:18:14Z",
      "finishedAt": "2026-11-24T22:33:59Z",
      "durationSec": 945,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-23"
      },
      "coverage": {
        "expectedDays": 327,
        "coveredDays": 327,
        "percent": 100.0,
        "rows": 3270,
        "feeRows": 17898,
        "productRows": 30816
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 126,
          "detail": "209 934 строк, 121 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 29,
          "detail": "8,2 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,6 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 24,
          "detail": "10,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 109,
          "detail": "10,7 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 641,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,7 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 706 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/45499631322"
    },
    {
      "id": "45367718236",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-24T09:42:27Z",
      "finishedAt": "2026-11-24T09:58:33Z",
      "durationSec": 966,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-23"
      },
      "coverage": {
        "expectedDays": 327,
        "coveredDays": 327,
        "percent": 100.0,
        "rows": 3270,
        "feeRows": 17882,
        "productRows": 30816
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "209 934 строк, 121 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 30,
          "detail": "8,2 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,6 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 24,
          "detail": "10,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 192,
          "detail": "10,7 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 611,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,7 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 705 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/45367718236"
    },
    {
      "id": "45291645708",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-23T23:46:19Z",
      "finishedAt": "2026-11-24T00:03:09Z",
      "durationSec": 1010,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-22"
      },
      "coverage": {
        "expectedDays": 326,
        "coveredDays": 326,
        "percent": 100.0,
        "rows": 3260,
        "feeRows": 17853,
        "productRows": 30174
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 98,
          "detail": "209 292 строк, 121 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 35,
          "detail": "8,1 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 31,
          "detail": "10,2 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 130,
          "detail": "10,5 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 701,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,6 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 686 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/45291645708"
    },
    {
      "id": "45130554269",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-23T07:22:00Z",
      "finishedAt": "2026-11-23T07:40:17Z",
      "durationSec": 1097,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-22"
      },
      "coverage": {
        "expectedDays": 326,
        "coveredDays": 326,
        "percent": 100.0,
        "rows": 3260,
        "feeRows": 17803,
        "productRows": 30174
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 127,
          "detail": "209 292 строк, 121 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 34,
          "detail": "8,0 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 29,
          "detail": "10,2 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 100,
          "detail": "10,5 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 793,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,6 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 684 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/45130554269"
    },
    {
      "id": "45060846749",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-22T19:27:28Z",
      "finishedAt": "2026-11-22T19:43:36Z",
      "durationSec": 968,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-21"
      },
      "coverage": {
        "expectedDays": 325,
        "coveredDays": 325,
        "percent": 100.0,
        "rows": 3250,
        "feeRows": 17788,
        "productRows": 30174
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 126,
          "detail": "208 650 строк, 120 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 54,
          "detail": "8,0 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 47,
          "detail": "10,2 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 111,
          "detail": "10,5 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 613,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,6 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 684 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/45060846749"
    },
    {
      "id": "44994127026",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-22T06:31:47Z",
      "finishedAt": "2026-11-22T06:51:49Z",
      "durationSec": 1202,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-21"
      },
      "coverage": {
        "expectedDays": 325,
        "coveredDays": 325,
        "percent": 100.0,
        "rows": 3250,
        "feeRows": 17747,
        "productRows": 30174
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 126,
          "detail": "208 650 строк, 120 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 35,
          "detail": "8,0 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,4 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 29,
          "detail": "10,2 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 170,
          "detail": "10,5 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 822,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,5 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 683 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/44994127026"
    },
    {
      "id": "44938984651",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-21T19:04:56Z",
      "finishedAt": "2026-11-21T19:20:20Z",
      "durationSec": 924,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-20"
      },
      "coverage": {
        "expectedDays": 324,
        "coveredDays": 324,
        "percent": 100.0,
        "rows": 3240,
        "feeRows": 17741,
        "productRows": 30174
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 126,
          "detail": "208 008 строк, 120 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 30,
          "detail": "8,0 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,4 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 24,
          "detail": "10,1 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 120,
          "detail": "10,5 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 611,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,5 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 682 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/44938984651"
    },
    {
      "id": "44877791549",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-21T06:55:14Z",
      "finishedAt": "2026-11-21T07:11:00Z",
      "durationSec": 946,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-20"
      },
      "coverage": {
        "expectedDays": 324,
        "coveredDays": 324,
        "percent": 100.0,
        "rows": 3240,
        "feeRows": 17689,
        "productRows": 30174
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 127,
          "detail": "208 008 строк, 120 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 34,
          "detail": "8,0 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,4 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 28,
          "detail": "10,1 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 131,
          "detail": "10,5 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 613,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,5 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 681 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/44877791549"
    },
    {
      "id": "44807166621",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-20T19:59:08Z",
      "finishedAt": "2026-11-20T20:14:20Z",
      "durationSec": 912,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-19"
      },
      "coverage": {
        "expectedDays": 323,
        "coveredDays": 323,
        "percent": 100.0,
        "rows": 3230,
        "feeRows": 17684,
        "productRows": 30174
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 127,
          "detail": "207 366 строк, 119 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 28,
          "detail": "8,0 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,4 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 22,
          "detail": "10,1 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 110,
          "detail": "10,5 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 611,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,5 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 681 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/44807166621"
    },
    {
      "id": "44691669111",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-20T06:59:35Z",
      "finishedAt": "2026-11-20T07:19:00Z",
      "durationSec": 1165,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-19"
      },
      "coverage": {
        "expectedDays": 323,
        "coveredDays": 323,
        "percent": 100.0,
        "rows": 3230,
        "feeRows": 17627,
        "productRows": 30174
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 127,
          "detail": "207 366 строк, 119 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 35,
          "detail": "8,0 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,4 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 32,
          "detail": "10,1 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 130,
          "detail": "10,5 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 823,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,5 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 679 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/44691669111"
    },
    {
      "id": "44608785606",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-19T20:27:03Z",
      "finishedAt": "2026-11-19T20:43:16Z",
      "durationSec": 973,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-18"
      },
      "coverage": {
        "expectedDays": 322,
        "coveredDays": 322,
        "percent": 100.0,
        "rows": 3220,
        "feeRows": 17586,
        "productRows": 30174
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 98,
          "detail": "206 724 строк, 119 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 37,
          "detail": "8,0 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,4 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 31,
          "detail": "10,1 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 174,
          "detail": "10,5 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 614,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,5 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 678 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/44608785606"
    },
    {
      "id": "44477728575",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-19T07:11:47Z",
      "finishedAt": "2026-11-19T07:30:07Z",
      "durationSec": 1100,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-18"
      },
      "coverage": {
        "expectedDays": 322,
        "coveredDays": 322,
        "percent": 100.0,
        "rows": 3220,
        "feeRows": 17476,
        "productRows": 30174
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 126,
          "detail": "206 724 строк, 119 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 25,
          "detail": "8,0 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,4 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 22,
          "detail": "10,1 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 120,
          "detail": "10,5 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 793,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,5 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 676 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/44477728575"
    },
    {
      "id": "44390504290",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-18T20:23:27Z",
      "finishedAt": "2026-11-18T20:39:00Z",
      "durationSec": 933,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-17"
      },
      "coverage": {
        "expectedDays": 321,
        "coveredDays": 321,
        "percent": 100.0,
        "rows": 3210,
        "feeRows": 17470,
        "productRows": 30174
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 156,
          "detail": "206 082 строк, 119 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 25,
          "detail": "8,0 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,4 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 20,
          "detail": "10,1 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 110,
          "detail": "10,5 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 611,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,5 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 676 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/44390504290"
    },
    {
      "id": "44256832870",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-18T07:10:42Z",
      "finishedAt": "2026-11-18T07:27:54Z",
      "durationSec": 1032,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-17"
      },
      "coverage": {
        "expectedDays": 321,
        "coveredDays": 321,
        "percent": 100.0,
        "rows": 3210,
        "feeRows": 17437,
        "productRows": 30174
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 127,
          "detail": "206 082 строк, 119 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 34,
          "detail": "8,0 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,4 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 29,
          "detail": "10,1 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 122,
          "detail": "10,5 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 706,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,5 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 674 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/44256832870"
    },
    {
      "id": "44172813525",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-17T20:46:27Z",
      "finishedAt": "2026-11-17T21:01:49Z",
      "durationSec": 922,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-16"
      },
      "coverage": {
        "expectedDays": 320,
        "coveredDays": 320,
        "percent": 100.0,
        "rows": 3200,
        "feeRows": 17422,
        "productRows": 30174
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 127,
          "detail": "205 440 строк, 118 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 26,
          "detail": "8,0 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,4 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 22,
          "detail": "10,1 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 121,
          "detail": "10,5 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 611,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,5 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 673 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/44172813525"
    },
    {
      "id": "44041091020",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-17T07:45:07Z",
      "finishedAt": "2026-11-17T08:05:01Z",
      "durationSec": 1194,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-16"
      },
      "coverage": {
        "expectedDays": 320,
        "coveredDays": 320,
        "percent": 100.0,
        "rows": 3200,
        "feeRows": 17400,
        "productRows": 30174
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 126,
          "detail": "205 440 строк, 118 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 53,
          "detail": "8,0 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,4 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 46,
          "detail": "10,1 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 182,
          "detail": "10,4 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 765,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,5 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 667 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/44041091020"
    },
    {
      "id": "43964922298",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-16T21:55:28Z",
      "finishedAt": "2026-11-16T22:11:38Z",
      "durationSec": 970,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-15"
      },
      "coverage": {
        "expectedDays": 319,
        "coveredDays": 319,
        "percent": 100.0,
        "rows": 3190,
        "feeRows": 17397,
        "productRows": 29532
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 126,
          "detail": "204 798 строк, 118 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 55,
          "detail": "7,9 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,3 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 47,
          "detail": "10,0 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 111,
          "detail": "10,3 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 614,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,3 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 654 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/43964922298"
    },
    {
      "id": "43814963935",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-16T06:10:34Z",
      "finishedAt": "2026-11-16T06:28:47Z",
      "durationSec": 1093,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-15"
      },
      "coverage": {
        "expectedDays": 319,
        "coveredDays": 319,
        "percent": 100.0,
        "rows": 3190,
        "feeRows": 17352,
        "productRows": 29532
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 126,
          "detail": "204 798 строк, 118 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 25,
          "detail": "7,9 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,3 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 23,
          "detail": "9,9 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 110,
          "detail": "10,3 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 793,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,3 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 653 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/43814963935"
    },
    {
      "id": "43748517256",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-15T18:45:20Z",
      "finishedAt": "2026-11-15T19:01:34Z",
      "durationSec": 974,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-14"
      },
      "coverage": {
        "expectedDays": 318,
        "coveredDays": 318,
        "percent": 100.0,
        "rows": 3180,
        "feeRows": 17347,
        "productRows": 29532
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 126,
          "detail": "204 156 строк, 118 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 45,
          "detail": "7,9 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,3 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 39,
          "detail": "9,9 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 131,
          "detail": "10,3 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 613,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,3 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 652 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/43748517256"
    },
    {
      "id": "43684459561",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-15T06:13:36Z",
      "finishedAt": "2026-11-15T06:30:46Z",
      "durationSec": 1030,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-14"
      },
      "coverage": {
        "expectedDays": 318,
        "coveredDays": 318,
        "percent": 100.0,
        "rows": 3180,
        "feeRows": 17305,
        "productRows": 29532
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "204 156 строк, 117 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 37,
          "detail": "7,9 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,3 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 31,
          "detail": "9,9 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 173,
          "detail": "10,3 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 675,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,3 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 651 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/43684459561"
    },
    {
      "id": "43623695883",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-14T17:55:15Z",
      "finishedAt": "2026-11-14T18:10:32Z",
      "durationSec": 917,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-13"
      },
      "coverage": {
        "expectedDays": 317,
        "coveredDays": 317,
        "percent": 100.0,
        "rows": 3170,
        "feeRows": 17282,
        "productRows": 29532
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 127,
          "detail": "203 514 строк, 117 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 25,
          "detail": "7,9 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,3 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 20,
          "detail": "9,9 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 120,
          "detail": "10,3 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 610,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,3 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 650 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/43623695883"
    },
    {
      "id": "43564658102",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-14T06:06:01Z",
      "finishedAt": "2026-11-14T06:22:42Z",
      "durationSec": 1001,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-13"
      },
      "coverage": {
        "expectedDays": 317,
        "coveredDays": 317,
        "percent": 100.0,
        "rows": 3170,
        "feeRows": 17260,
        "productRows": 29532
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 158,
          "detail": "203 514 строк, 117 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 37,
          "detail": "7,9 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,3 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 30,
          "detail": "9,9 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 112,
          "detail": "10,3 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 646,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,3 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 649 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/43564658102"
    },
    {
      "id": "43493288795",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-13T19:33:16Z",
      "finishedAt": "2026-11-13T19:48:50Z",
      "durationSec": 934,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-12"
      },
      "coverage": {
        "expectedDays": 316,
        "coveredDays": 316,
        "percent": 100.0,
        "rows": 3160,
        "feeRows": 17250,
        "productRows": 29532
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 127,
          "detail": "202 872 строк, 117 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 28,
          "detail": "7,8 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,3 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 25,
          "detail": "9,9 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 131,
          "detail": "10,3 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 612,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,3 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 648 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/43493288795"
    },
    {
      "id": "43378652057",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-13T06:25:58Z",
      "finishedAt": "2026-11-13T06:45:10Z",
      "durationSec": 1152,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-12"
      },
      "coverage": {
        "expectedDays": 316,
        "coveredDays": 316,
        "percent": 100.0,
        "rows": 3160,
        "feeRows": 17027,
        "productRows": 29532
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 95,
          "detail": "202 872 строк, 117 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 53,
          "detail": "7,8 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 45,
          "detail": "9,9 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 120,
          "detail": "10,2 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 823,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,3 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 645 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/43378652057"
    },
    {
      "id": "43294100622",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-12T19:49:35Z",
      "finishedAt": "2026-11-12T20:06:06Z",
      "durationSec": 991,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-11"
      },
      "coverage": {
        "expectedDays": 315,
        "coveredDays": 315,
        "percent": 100.0,
        "rows": 3150,
        "feeRows": 16989,
        "productRows": 29532
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 126,
          "detail": "202 230 строк, 116 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 36,
          "detail": "7,8 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 29,
          "detail": "9,9 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 170,
          "detail": "10,2 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 611,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,3 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 643 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/43294100622"
    },
    {
      "id": "43171976316",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-12T06:59:38Z",
      "finishedAt": "2026-11-12T07:16:33Z",
      "durationSec": 1015,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-11"
      },
      "coverage": {
        "expectedDays": 315,
        "coveredDays": 315,
        "percent": 100.0,
        "rows": 3150,
        "feeRows": 16979,
        "productRows": 29532
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 126,
          "detail": "202 230 строк, 116 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 50,
          "detail": "7,8 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 44,
          "detail": "9,9 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 109,
          "detail": "10,2 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 671,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,3 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 642 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/43171976316"
    },
    {
      "id": "43087769983",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-11T19:30:14Z",
      "finishedAt": "2026-11-11T19:46:16Z",
      "durationSec": 962,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-10"
      },
      "coverage": {
        "expectedDays": 314,
        "coveredDays": 314,
        "percent": 100.0,
        "rows": 3140,
        "feeRows": 16975,
        "productRows": 29532
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "201 588 строк, 116 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 52,
          "detail": "7,8 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 46,
          "detail": "9,9 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 135,
          "detail": "10,2 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 616,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,3 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 642 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/43087769983"
    },
    {
      "id": "42969089355",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-11T05:57:27Z",
      "finishedAt": "2026-11-11T06:17:30Z",
      "durationSec": 1203,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-10"
      },
      "coverage": {
        "expectedDays": 314,
        "coveredDays": 314,
        "percent": 100.0,
        "rows": 3140,
        "feeRows": 16939,
        "productRows": 29532
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "201 588 строк, 116 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 34,
          "detail": "7,8 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 29,
          "detail": "9,9 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 110,
          "detail": "10,2 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 914,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 640 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/42969089355"
    },
    {
      "id": "42887213592",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-10T19:38:08Z",
      "finishedAt": "2026-11-10T19:54:20Z",
      "durationSec": 972,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-09"
      },
      "coverage": {
        "expectedDays": 313,
        "coveredDays": 313,
        "percent": 100.0,
        "rows": 3130,
        "feeRows": 16925,
        "productRows": 29532
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 128,
          "detail": "200 946 строк, 116 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 36,
          "detail": "7,8 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 30,
          "detail": "9,9 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 131,
          "detail": "10,2 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 613,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 640 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/42887213592"
    },
    {
      "id": "42772848604",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-10T07:05:26Z",
      "finishedAt": "2026-11-10T07:26:28Z",
      "durationSec": 1262,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-09"
      },
      "coverage": {
        "expectedDays": 313,
        "coveredDays": 313,
        "percent": 100.0,
        "rows": 3130,
        "feeRows": 16889,
        "productRows": 29532
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "200 946 строк, 115 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 32,
          "detail": "7,8 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 30,
          "detail": "9,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 172,
          "detail": "10,2 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 915,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 634 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/42772848604"
    },
    {
      "id": "42710076429",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-09T22:14:41Z",
      "finishedAt": "2026-11-09T22:29:41Z",
      "durationSec": 900,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-08"
      },
      "coverage": {
        "expectedDays": 312,
        "coveredDays": 312,
        "percent": 100.0,
        "rows": 3120,
        "feeRows": 16889,
        "productRows": 28890
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "200 304 строк, 115 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 34,
          "detail": "7,7 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,1 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 29,
          "detail": "9,7 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 111,
          "detail": "10,1 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 612,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,1 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 626 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/42710076429"
    },
    {
      "id": "42570819327",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-09T06:03:59Z",
      "finishedAt": "2026-11-09T06:21:42Z",
      "durationSec": 1063,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-08"
      },
      "coverage": {
        "expectedDays": 312,
        "coveredDays": 312,
        "percent": 100.0,
        "rows": 3120,
        "feeRows": 16856,
        "productRows": 28890
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "200 304 строк, 115 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 44,
          "detail": "7,7 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,1 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 38,
          "detail": "9,7 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 101,
          "detail": "10,1 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 764,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,1 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 624 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/42570819327"
    },
    {
      "id": "42507141090",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-08T17:52:46Z",
      "finishedAt": "2026-11-08T18:08:38Z",
      "durationSec": 952,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-07"
      },
      "coverage": {
        "expectedDays": 311,
        "coveredDays": 311,
        "percent": 100.0,
        "rows": 3421,
        "feeRows": 16852,
        "productRows": 29115
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 127,
          "detail": "201 217 строк, 116 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 35,
          "detail": "7,8 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 31,
          "detail": "9,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 130,
          "detail": "10,2 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 611,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 631 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/42507141090"
    },
    {
      "id": "42452375505",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-08T05:51:17Z",
      "finishedAt": "2026-11-08T06:10:32Z",
      "durationSec": 1155,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-07"
      },
      "coverage": {
        "expectedDays": 311,
        "coveredDays": 311,
        "percent": 100.0,
        "rows": 3421,
        "feeRows": 16816,
        "productRows": 29115
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "201 217 строк, 115 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 25,
          "detail": "7,8 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 21,
          "detail": "9,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 172,
          "detail": "10,2 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 824,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 630 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/42452375505"
    },
    {
      "id": "42397623793",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-07T17:42:30Z",
      "finishedAt": "2026-11-07T17:58:09Z",
      "durationSec": 939,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-06"
      },
      "coverage": {
        "expectedDays": 310,
        "coveredDays": 310,
        "percent": 100.0,
        "rows": 3410,
        "feeRows": 16811,
        "productRows": 29115
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "200 570 строк, 115 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 54,
          "detail": "7,8 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 47,
          "detail": "9,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 111,
          "detail": "10,2 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 614,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 630 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/42397623793"
    },
    {
      "id": "42344261788",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-07T05:48:25Z",
      "finishedAt": "2026-11-07T06:06:17Z",
      "durationSec": 1072,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-06"
      },
      "coverage": {
        "expectedDays": 310,
        "coveredDays": 310,
        "percent": 100.0,
        "rows": 3410,
        "feeRows": 16778,
        "productRows": 29115
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 127,
          "detail": "200 570 строк, 115 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 23,
          "detail": "7,8 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 19,
          "detail": "9,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 121,
          "detail": "10,2 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 765,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 628 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/42344261788"
    },
    {
      "id": "42278094210",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-06T19:16:03Z",
      "finishedAt": "2026-11-06T19:32:14Z",
      "durationSec": 971,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-05"
      },
      "coverage": {
        "expectedDays": 309,
        "coveredDays": 309,
        "percent": 100.0,
        "rows": 3399,
        "feeRows": 16773,
        "productRows": 29115
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 125,
          "detail": "199 923 строк, 115 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 52,
          "detail": "7,8 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 45,
          "detail": "9,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 119,
          "detail": "10,2 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 611,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 628 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/42278094210"
    },
    {
      "id": "42174341832",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-06T06:25:37Z",
      "finishedAt": "2026-11-06T06:43:31Z",
      "durationSec": 1074,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-05"
      },
      "coverage": {
        "expectedDays": 309,
        "coveredDays": 309,
        "percent": 100.0,
        "rows": 3399,
        "feeRows": 16740,
        "productRows": 29115
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 126,
          "detail": "199 923 строк, 115 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 53,
          "detail": "7,8 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 45,
          "detail": "9,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 130,
          "detail": "10,2 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 703,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 626 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/42174341832"
    },
    {
      "id": "42097849505",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-05T19:51:22Z",
      "finishedAt": "2026-11-05T20:08:00Z",
      "durationSec": 998,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-04"
      },
      "coverage": {
        "expectedDays": 308,
        "coveredDays": 308,
        "percent": 100.0,
        "rows": 3388,
        "feeRows": 16735,
        "productRows": 29115
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 157,
          "detail": "199 276 строк, 114 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 24,
          "detail": "7,8 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 20,
          "detail": "9,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 171,
          "detail": "10,2 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 612,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 626 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/42097849505"
    },
    {
      "id": "41980780978",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-05T06:29:49Z",
      "finishedAt": "2026-11-05T06:49:14Z",
      "durationSec": 1165,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-04"
      },
      "coverage": {
        "expectedDays": 308,
        "coveredDays": 308,
        "percent": 100.0,
        "rows": 3388,
        "feeRows": 16699,
        "productRows": 29115
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "199 276 строк, 114 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 35,
          "detail": "7,8 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 31,
          "detail": "9,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 121,
          "detail": "10,1 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 856,
          "detail": "позиций 27, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 624 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/41980780978"
    },
    {
      "id": "41899213861",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-04T19:40:35Z",
      "finishedAt": "2026-11-04T19:55:29Z",
      "durationSec": 894,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-03"
      },
      "coverage": {
        "expectedDays": 307,
        "coveredDays": 307,
        "percent": 100.0,
        "rows": 3377,
        "feeRows": 16676,
        "productRows": 29115
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 126,
          "detail": "198 629 строк, 114 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 24,
          "detail": "7,8 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 19,
          "detail": "9,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 100,
          "detail": "10,1 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 613,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 624 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/41899213861"
    },
    {
      "id": "41894170978",
      "integration": "amazon-economics",
      "trigger": "workflow_dispatch",
      "status": "success",
      "startedAt": "2026-11-04T19:09:23Z",
      "finishedAt": "2026-11-04T19:24:26Z",
      "durationSec": 903,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-03"
      },
      "coverage": {
        "expectedDays": 307,
        "coveredDays": 307,
        "percent": 100.0,
        "rows": 3377,
        "feeRows": 16676,
        "productRows": 29115
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 126,
          "detail": "198 629 строк, 114 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 26,
          "detail": "7,8 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 22,
          "detail": "9,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 100,
          "detail": "10,1 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 612,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-10-31, стран 6, 12 240 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 624 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/41894170978"
    },
    {
      "id": "41782842077",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-04T06:01:49Z",
      "finishedAt": "2026-11-04T06:19:12Z",
      "durationSec": 1043,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-03"
      },
      "coverage": {
        "expectedDays": 307,
        "coveredDays": 307,
        "percent": 100.0,
        "rows": 3377,
        "feeRows": 16642,
        "productRows": 29115
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "198 629 строк, 114 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 52,
          "detail": "7,8 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 45,
          "detail": "9,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 100,
          "detail": "10,1 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 732,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 618 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/41782842077"
    },
    {
      "id": "41703146668",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-03T19:25:41Z",
      "finishedAt": "2026-11-03T19:42:19Z",
      "durationSec": 998,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-02"
      },
      "coverage": {
        "expectedDays": 306,
        "coveredDays": 306,
        "percent": 100.0,
        "rows": 3366,
        "feeRows": 16615,
        "productRows": 29115
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 126,
          "detail": "197 982 строк, 114 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 50,
          "detail": "7,8 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 44,
          "detail": "9,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 142,
          "detail": "10,1 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 615,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,1 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 618 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/41703146668"
    },
    {
      "id": "41590600295",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-03T06:33:17Z",
      "finishedAt": "2026-11-03T06:50:25Z",
      "durationSec": 1028,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-02"
      },
      "coverage": {
        "expectedDays": 306,
        "coveredDays": 306,
        "percent": 100.0,
        "rows": 3366,
        "feeRows": 16581,
        "productRows": 29115
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 127,
          "detail": "197 982 строк, 114 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 53,
          "detail": "7,8 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 47,
          "detail": "9,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 163,
          "detail": "10,1 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 617,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,1 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 611 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/41590600295"
    },
    {
      "id": "41530370030",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-02T21:39:48Z",
      "finishedAt": "2026-11-02T21:55:35Z",
      "durationSec": 947,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-01"
      },
      "coverage": {
        "expectedDays": 305,
        "coveredDays": 305,
        "percent": 100.0,
        "rows": 3355,
        "feeRows": 16575,
        "productRows": 28468
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 156,
          "detail": "197 335 строк, 113 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 24,
          "detail": "7,6 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,1 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 20,
          "detail": "9,6 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 121,
          "detail": "10,0 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 611,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,0 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 603 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/41530370030"
    },
    {
      "id": "41396312634",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-02T05:50:15Z",
      "finishedAt": "2026-11-02T06:09:25Z",
      "durationSec": 1150,
      "period": {
        "from": "2026-01-01",
        "to": "2026-11-01"
      },
      "coverage": {
        "expectedDays": 305,
        "coveredDays": 305,
        "percent": 100.0,
        "rows": 3355,
        "feeRows": 16525,
        "productRows": 28468
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 157,
          "detail": "197 335 строк, 113 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 34,
          "detail": "7,6 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,1 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 29,
          "detail": "9,6 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 121,
          "detail": "10,0 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 794,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,0 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 602 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/41396312634"
    },
    {
      "id": "41333734565",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-01T17:53:14Z",
      "finishedAt": "2026-11-01T18:08:33Z",
      "durationSec": 919,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-31"
      },
      "coverage": {
        "expectedDays": 304,
        "coveredDays": 304,
        "percent": 100.0,
        "rows": 3344,
        "feeRows": 16492,
        "productRows": 28468
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "196 688 строк, 113 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 29,
          "detail": "7,6 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,0 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 26,
          "detail": "9,6 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 140,
          "detail": "10,0 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 612,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,0 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 601 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/41333734565"
    },
    {
      "id": "41278428300",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-11-01T05:50:01Z",
      "finishedAt": "2026-11-01T06:13:55Z",
      "durationSec": 1434,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-31"
      },
      "coverage": {
        "expectedDays": 304,
        "coveredDays": 304,
        "percent": 100.0,
        "rows": 3344,
        "feeRows": 16463,
        "productRows": 28468
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "196 688 строк, 113 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 44,
          "detail": "7,6 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,0 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 37,
          "detail": "9,6 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 142,
          "detail": "10,0 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 1100,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,0 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 600 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/41278428300"
    },
    {
      "id": "41223405173",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-31T17:12:38Z",
      "finishedAt": "2026-10-31T17:28:18Z",
      "durationSec": 940,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-30"
      },
      "coverage": {
        "expectedDays": 303,
        "coveredDays": 303,
        "percent": 100.0,
        "rows": 3333,
        "feeRows": 16431,
        "productRows": 28468
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 95,
          "detail": "196 041 строк, 113 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 51,
          "detail": "7,6 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,0 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 44,
          "detail": "9,6 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 120,
          "detail": "10,0 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 612,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,0 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 599 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/41223405173"
    },
    {
      "id": "41172424202",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-31T05:23:49Z",
      "finishedAt": "2026-10-31T05:44:22Z",
      "durationSec": 1233,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-30"
      },
      "coverage": {
        "expectedDays": 303,
        "coveredDays": 303,
        "percent": 100.0,
        "rows": 3333,
        "feeRows": 16397,
        "productRows": 28468
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "196 041 строк, 112 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 49,
          "detail": "7,6 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,0 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 42,
          "detail": "9,6 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 111,
          "detail": "10,0 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 917,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,0 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 598 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/41172424202"
    },
    {
      "id": "41102704714",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-30T17:57:30Z",
      "finishedAt": "2026-10-30T18:13:14Z",
      "durationSec": 944,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-29"
      },
      "coverage": {
        "expectedDays": 302,
        "coveredDays": 302,
        "percent": 100.0,
        "rows": 3322,
        "feeRows": 16372,
        "productRows": 28468
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "195 394 строк, 112 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 50,
          "detail": "7,6 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,0 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 44,
          "detail": "9,6 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 121,
          "detail": "9,9 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 614,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,0 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 597 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/41102704714"
    },
    {
      "id": "41009216539",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-30T05:34:55Z",
      "finishedAt": "2026-10-30T06:04:23Z",
      "durationSec": 1768,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-29"
      },
      "coverage": {
        "expectedDays": 302,
        "coveredDays": 302,
        "percent": 100.0,
        "rows": 3322,
        "feeRows": 16340,
        "productRows": 28468
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "195 394 строк, 112 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 34,
          "detail": "7,6 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,0 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 29,
          "detail": "9,6 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 886,
          "detail": "9,9 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 703,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,0 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 595 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/41009216539"
    },
    {
      "id": "40930359023",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-29T18:23:36Z",
      "finishedAt": "2026-10-29T18:46:50Z",
      "durationSec": 1394,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-28"
      },
      "coverage": {
        "expectedDays": 301,
        "coveredDays": 301,
        "percent": 100.0,
        "rows": 3311,
        "feeRows": 16315,
        "productRows": 28468
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "194 747 строк, 112 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 32,
          "detail": "7,6 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,0 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 28,
          "detail": "9,6 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "failed",
          "durationSec": 611,
          "detail": "Отчёт B072PPT9V3 B0DMTJXH9W B0854MW97N B07JZCWJMW B07PPXKJPQ B0DJ1DGY6J B0F63Q4BLX B0933B1NKB B0DMTMHVK4 B0FVG9MZR8 B0DNT4FNZ9 B0933F6ZWD B08NCRRM6M B0FNX21TZF B0F79C4Y9C B0GGJ6VRCQ B0DNTPCLRN B0933DBFMS за 2026-10-18..2026-10-24 не собрался за отведённое время"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 610,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,6 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 527 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/40930359023"
    },
    {
      "id": "40824291364",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-29T05:35:42Z",
      "finishedAt": "2026-10-29T05:53:00Z",
      "durationSec": 1038,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-28"
      },
      "coverage": {
        "expectedDays": 301,
        "coveredDays": 301,
        "percent": 100.0,
        "rows": 3311,
        "feeRows": 16280,
        "productRows": 28468
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 125,
          "detail": "194 747 строк, 112 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 51,
          "detail": "7,6 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,0 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 44,
          "detail": "9,6 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 130,
          "detail": "9,9 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 673,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "10,0 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 593 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/40824291364"
    },
    {
      "id": "40743795061",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-28T18:18:02Z",
      "finishedAt": "2026-10-28T18:33:59Z",
      "durationSec": 957,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-27"
      },
      "coverage": {
        "expectedDays": 300,
        "coveredDays": 300,
        "percent": 100.0,
        "rows": 3300,
        "feeRows": 16257,
        "productRows": 28468
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 95,
          "detail": "194 100 строк, 111 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 54,
          "detail": "7,6 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,0 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 47,
          "detail": "9,6 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 129,
          "detail": "9,9 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 611,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,9 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 592 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/40743795061"
    },
    {
      "id": "40638018476",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-28T05:26:39Z",
      "finishedAt": "2026-10-28T05:53:00Z",
      "durationSec": 1581,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-27"
      },
      "coverage": {
        "expectedDays": 300,
        "coveredDays": 300,
        "percent": 100.0,
        "rows": 3300,
        "feeRows": 16224,
        "productRows": 28468
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 126,
          "detail": "194 100 строк, 111 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 21,
          "detail": "7,6 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,0 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 18,
          "detail": "9,6 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 612,
          "detail": "9,9 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 794,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,9 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 590 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/40638018476"
    },
    {
      "id": "40554959035",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-27T17:54:31Z",
      "finishedAt": "2026-10-27T18:10:46Z",
      "durationSec": 975,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-26"
      },
      "coverage": {
        "expectedDays": 299,
        "coveredDays": 299,
        "percent": 100.0,
        "rows": 3289,
        "feeRows": 16198,
        "productRows": 28468
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "193 453 строк, 111 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 44,
          "detail": "7,6 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,0 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 38,
          "detail": "9,6 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 152,
          "detail": "9,9 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 614,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,9 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 590 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/40554959035"
    },
    {
      "id": "40452031741",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-27T04:51:33Z",
      "finishedAt": "2026-10-27T05:21:45Z",
      "durationSec": 1812,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-26"
      },
      "coverage": {
        "expectedDays": 299,
        "coveredDays": 299,
        "percent": 100.0,
        "rows": 3289,
        "feeRows": 16163,
        "productRows": 28468
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "193 453 строк, 111 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 21,
          "detail": "7,6 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,0 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 19,
          "detail": "9,5 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "failed",
          "durationSec": 22,
          "detail": "Отчёт B072PPT9V3 B0DMTJXH9W B0854MW97N B07JZCWJMW B07PPXKJPQ B0DJ1DGY6J B0F63Q4BLX B0933B1NKB B0DMTMHVK4 B0FVG9MZR8 B0DNT4FNZ9 B0933F6ZWD B08NCRRM6M B0FNX21TZF B0F79C4Y9C B0GGJ6VRCQ B0DNTPCLRN B0933DBFMS за 2026-10-18..2026-10-24 завершился со статусом FATAL"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 1644,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,6 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 517 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/40452031741"
    },
    {
      "id": "40379438011",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-26T18:38:04Z",
      "finishedAt": "2026-10-26T18:56:01Z",
      "durationSec": 1077,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-25"
      },
      "coverage": {
        "expectedDays": 298,
        "coveredDays": 298,
        "percent": 100.0,
        "rows": 3278,
        "feeRows": 16157,
        "productRows": 27821
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "192 806 строк, 111 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 51,
          "detail": "7,5 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 45,
          "detail": "9,4 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 243,
          "detail": "9,8 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 614,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 579 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/40379438011"
    },
    {
      "id": "40269645046",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-26T04:33:03Z",
      "finishedAt": "2026-10-26T05:16:33Z",
      "durationSec": 2610,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-25"
      },
      "coverage": {
        "expectedDays": 298,
        "coveredDays": 298,
        "percent": 100.0,
        "rows": 3278,
        "feeRows": 16092,
        "productRows": 27821
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "192 806 строк, 111 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 28,
          "detail": "7,5 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 26,
          "detail": "9,4 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "failed",
          "durationSec": 680,
          "detail": "Отчёт B0GGJ4RNBC B0D7QMZZDG B0GQVR12BX B0D7QMS49B за 2026-10-11..2026-10-17 не собрался за отведённое время"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 1763,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,4 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 507 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/40269645046"
    },
    {
      "id": "40209730465",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-25T16:02:03Z",
      "finishedAt": "2026-10-25T16:27:01Z",
      "durationSec": 1498,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-24"
      },
      "coverage": {
        "expectedDays": 297,
        "coveredDays": 297,
        "percent": 100.0,
        "rows": 3267,
        "feeRows": 16092,
        "productRows": 27821
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 127,
          "detail": "192 159 строк, 110 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 51,
          "detail": "7,5 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 45,
          "detail": "9,4 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "failed",
          "durationSec": 637,
          "detail": "Отчёт B072PPT9V3 B0DMTJXH9W B0854MW97N B07JZCWJMW B07PPXKJPQ B0DJ1DGY6J B0F63Q4BLX B0933B1NKB B0DMTMHVK4 B0FVG9MZR8 B0DNT4FNZ9 B0933F6ZWD B08NCRRM6M B0FNX21TZF B0F79C4Y9C B0GGJ6VRCQ B0DNTPCLRN B0933DBFMS за 2026-10-04..2026-10-10 не собрался за отведённое время"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 614,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,4 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 507 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/40209730465"
    },
    {
      "id": "40162053191",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-25T04:29:26Z",
      "finishedAt": "2026-10-25T05:11:59Z",
      "durationSec": 2553,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-24"
      },
      "coverage": {
        "expectedDays": 297,
        "coveredDays": 297,
        "percent": 100.0,
        "rows": 3267,
        "feeRows": 16029,
        "productRows": 27821
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 127,
          "detail": "192 159 строк, 110 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 51,
          "detail": "7,5 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 44,
          "detail": "9,4 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "failed",
          "durationSec": 614,
          "detail": "Отчёт B072PPT9V3 B0DMTJXH9W B0854MW97N B07JZCWJMW B07PPXKJPQ B0DJ1DGY6J B0F63Q4BLX B0933B1NKB B0DMTMHVK4 B0FVG9MZR8 B0DNT4FNZ9 B0933F6ZWD B08NCRRM6M B0FNX21TZF B0F79C4Y9C B0GGJ6VRCQ B0DNTPCLRN B0933DBFMS за 2026-10-11..2026-10-17 не собрался за отведённое время"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 1702,
          "detail": "позиций 28, единиц за порогом 1"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,4 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 506 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/40162053191"
    },
    {
      "id": "40108753831",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-24T15:49:54Z",
      "finishedAt": "2026-10-24T16:05:20Z",
      "durationSec": 926,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-23"
      },
      "coverage": {
        "expectedDays": 296,
        "coveredDays": 296,
        "percent": 100.0,
        "rows": 3256,
        "feeRows": 16029,
        "productRows": 27821
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 95,
          "detail": "191 512 строк, 110 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 49,
          "detail": "7,4 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 43,
          "detail": "9,4 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 109,
          "detail": "9,8 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 611,
          "detail": "позиций 28, единиц за порогом 1"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 575 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/40108753831"
    },
    {
      "id": "40062283823",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-24T04:25:37Z",
      "finishedAt": "2026-10-24T04:58:54Z",
      "durationSec": 1997,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-23"
      },
      "coverage": {
        "expectedDays": 296,
        "coveredDays": 296,
        "percent": 100.0,
        "rows": 3256,
        "feeRows": 15973,
        "productRows": 27821
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "191 512 строк, 110 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 34,
          "detail": "7,4 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,8 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 31,
          "detail": "9,4 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 111,
          "detail": "9,8 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 1704,
          "detail": "позиций 28, единиц за порогом 1"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 573 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/40062283823"
    },
    {
      "id": "39991119721",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-23T16:57:54Z",
      "finishedAt": "2026-10-23T17:11:22Z",
      "durationSec": 808,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-22"
      },
      "coverage": {
        "expectedDays": 295,
        "coveredDays": 295,
        "percent": 100.0,
        "rows": 2950,
        "feeRows": 15971,
        "productRows": 11309
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 65,
          "detail": "77 585 строк, 57 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 14,
          "detail": "4,5 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "4,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 14,
          "detail": "6,5 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 90,
          "detail": "6,8 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 611,
          "detail": "позиций 28, единиц за порогом 1"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 293 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/39991119721"
    },
    {
      "id": "39901137806",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-23T04:35:36Z",
      "finishedAt": "2026-10-23T05:09:57Z",
      "durationSec": 2061,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-22"
      },
      "coverage": {
        "expectedDays": 295,
        "coveredDays": 295,
        "percent": 100.0,
        "rows": 2950,
        "feeRows": 15898,
        "productRows": 11309
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 65,
          "detail": "77 585 строк, 57 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 28,
          "detail": "4,5 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "4,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 28,
          "detail": "6,4 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 99,
          "detail": "6,8 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 1819,
          "detail": "позиций 28, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 292 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/39901137806"
    },
    {
      "id": "39819318988",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-22T17:03:37Z",
      "finishedAt": "2026-10-22T17:18:52Z",
      "durationSec": 915,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-21"
      },
      "coverage": {
        "expectedDays": 294,
        "coveredDays": 294,
        "percent": 100.0,
        "rows": 2940,
        "feeRows": 15898,
        "productRows": 11309
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 67,
          "detail": "77 322 строк, 57 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 27,
          "detail": "4,5 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "4,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 28,
          "detail": "6,4 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 163,
          "detail": "6,8 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 615,
          "detail": "позиций 24, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 291 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/39819318988"
    },
    {
      "id": "39722743075",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-22T04:30:26Z",
      "finishedAt": "2026-10-22T05:09:14Z",
      "durationSec": 2328,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-21"
      },
      "coverage": {
        "expectedDays": 294,
        "coveredDays": 294,
        "percent": 100.0,
        "rows": 2940,
        "feeRows": 15830,
        "productRows": 11309
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 95,
          "detail": "77 322 строк, 57 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 27,
          "detail": "4,5 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "4,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 28,
          "detail": "6,4 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 101,
          "detail": "6,8 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 2062,
          "detail": "позиций 24, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 289 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/39722743075"
    },
    {
      "id": "39640560138",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-21T17:04:55Z",
      "finishedAt": "2026-10-21T17:18:42Z",
      "durationSec": 827,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-20"
      },
      "coverage": {
        "expectedDays": 293,
        "coveredDays": 293,
        "percent": 100.0,
        "rows": 2930,
        "feeRows": 15830,
        "productRows": 11309
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 65,
          "detail": "77 059 строк, 57 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 22,
          "detail": "4,5 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "4,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 23,
          "detail": "6,4 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 89,
          "detail": "6,8 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 609,
          "detail": "позиций 24, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 289 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/39640560138"
    },
    {
      "id": "39544548059",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-21T04:32:00Z",
      "finishedAt": "2026-10-21T05:06:22Z",
      "durationSec": 2062,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-20"
      },
      "coverage": {
        "expectedDays": 293,
        "coveredDays": 293,
        "percent": 100.0,
        "rows": 2930,
        "feeRows": 15771,
        "productRows": 11309
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 66,
          "detail": "77 059 строк, 57 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 28,
          "detail": "4,5 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "4,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 28,
          "detail": "6,4 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 90,
          "detail": "6,8 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 1821,
          "detail": "позиций 24, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 287 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/39544548059"
    },
    {
      "id": "39460879649",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-20T16:50:03Z",
      "finishedAt": "2026-10-20T17:05:01Z",
      "durationSec": 898,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-19"
      },
      "coverage": {
        "expectedDays": 292,
        "coveredDays": 292,
        "percent": 100.0,
        "rows": 2920,
        "feeRows": 15771,
        "productRows": 11309
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 66,
          "detail": "76 796 строк, 57 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 18,
          "detail": "4,5 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "4,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 19,
          "detail": "6,4 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 141,
          "detail": "6,8 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 640,
          "detail": "позиций 24, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 287 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/39460879649"
    },
    {
      "id": "39370661115",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-20T04:38:48Z",
      "finishedAt": "2026-10-20T05:10:19Z",
      "durationSec": 1891,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-19"
      },
      "coverage": {
        "expectedDays": 292,
        "coveredDays": 292,
        "percent": 100.0,
        "rows": 2920,
        "feeRows": 15695,
        "productRows": 11266
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 66,
          "detail": "76 504 строк, 56 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 19,
          "detail": "4,5 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "4,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 20,
          "detail": "6,4 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 120,
          "detail": "6,7 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 1638,
          "detail": "позиций 24, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 278 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/39370661115"
    },
    {
      "id": "39304524766",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-19T18:40:50Z",
      "finishedAt": "2026-10-19T18:54:47Z",
      "durationSec": 837,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-18"
      },
      "coverage": {
        "expectedDays": 291,
        "coveredDays": 291,
        "percent": 100.0,
        "rows": 2910,
        "feeRows": 15695,
        "productRows": 11004
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 95,
          "detail": "76 242 строк, 56 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 18,
          "detail": "4,4 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "4,8 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 18,
          "detail": "6,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 88,
          "detail": "6,7 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 608,
          "detail": "позиций 24, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,7 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 278 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/39304524766"
    },
    {
      "id": "39199662489",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-19T04:28:49Z",
      "finishedAt": "2026-10-19T05:00:27Z",
      "durationSec": 1898,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-18"
      },
      "coverage": {
        "expectedDays": 291,
        "coveredDays": 291,
        "percent": 100.0,
        "rows": 2910,
        "feeRows": 15640,
        "productRows": 11004
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "76 242 строк, 56 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 15,
          "detail": "4,4 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "4,8 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 16,
          "detail": "6,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 91,
          "detail": "6,7 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 1669,
          "detail": "позиций 24, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,7 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 276 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/39199662489"
    },
    {
      "id": "39141982994",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-18T15:46:25Z",
      "finishedAt": "2026-10-18T16:01:38Z",
      "durationSec": 913,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-17"
      },
      "coverage": {
        "expectedDays": 290,
        "coveredDays": 290,
        "percent": 100.0,
        "rows": 2900,
        "feeRows": 15640,
        "productRows": 11004
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 65,
          "detail": "75 980 строк, 56 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 27,
          "detail": "4,4 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "4,8 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 27,
          "detail": "6,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 170,
          "detail": "6,7 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 610,
          "detail": "позиций 24, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,7 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 276 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/39141982994"
    },
    {
      "id": "39096634629",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-18T04:18:34Z",
      "finishedAt": "2026-10-18T04:58:54Z",
      "durationSec": 2420,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-17"
      },
      "coverage": {
        "expectedDays": 290,
        "coveredDays": 290,
        "percent": 100.0,
        "rows": 2900,
        "feeRows": 15591,
        "productRows": 11004
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 65,
          "detail": "75 980 строк, 56 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 17,
          "detail": "4,4 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "4,8 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 18,
          "detail": "6,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 98,
          "detail": "6,7 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 2209,
          "detail": "позиций 24, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,7 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 275 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/39096634629"
    },
    {
      "id": "39045039404",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-17T15:26:23Z",
      "finishedAt": "2026-10-17T15:40:32Z",
      "durationSec": 849,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-16"
      },
      "coverage": {
        "expectedDays": 289,
        "coveredDays": 289,
        "percent": 100.0,
        "rows": 2890,
        "feeRows": 15588,
        "productRows": 11004
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 65,
          "detail": "75 718 строк, 56 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 26,
          "detail": "4,4 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "4,8 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 27,
          "detail": "6,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 101,
          "detail": "6,7 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 612,
          "detail": "позиций 24, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,7 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 275 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/39045039404"
    },
    {
      "id": "39001729776",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-17T04:13:10Z",
      "finishedAt": "2026-10-17T04:47:57Z",
      "durationSec": 2087,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-16"
      },
      "coverage": {
        "expectedDays": 289,
        "coveredDays": 289,
        "percent": 100.0,
        "rows": 2890,
        "feeRows": 15526,
        "productRows": 11004
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 68,
          "detail": "75 718 строк, 56 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 16,
          "detail": "4,4 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "4,8 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 17,
          "detail": "6,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 91,
          "detail": "6,7 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 1882,
          "detail": "позиций 24, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,7 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 273 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/39001729776"
    },
    {
      "id": "38932668018",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-16T16:31:53Z",
      "finishedAt": "2026-10-16T16:46:03Z",
      "durationSec": 850,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-15"
      },
      "coverage": {
        "expectedDays": 288,
        "coveredDays": 288,
        "percent": 100.0,
        "rows": 2880,
        "feeRows": 15526,
        "productRows": 11004
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 66,
          "detail": "75 456 строк, 56 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 27,
          "detail": "4,4 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "4,8 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 27,
          "detail": "6,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 100,
          "detail": "6,7 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 612,
          "detail": "позиций 24, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,7 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 273 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/38932668018"
    },
    {
      "id": "38850097227",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-16T04:20:21Z",
      "finishedAt": "2026-10-16T04:55:56Z",
      "durationSec": 2135,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-15"
      },
      "coverage": {
        "expectedDays": 288,
        "coveredDays": 288,
        "percent": 100.0,
        "rows": 2880,
        "feeRows": 15468,
        "productRows": 11004
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 65,
          "detail": "75 456 строк, 56 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 19,
          "detail": "4,4 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "4,8 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 20,
          "detail": "6,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 139,
          "detail": "6,7 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 1877,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,7 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 272 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/38850097227"
    },
    {
      "id": "38772379032",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-15T16:50:53Z",
      "finishedAt": "2026-10-15T17:05:36Z",
      "durationSec": 883,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-14"
      },
      "coverage": {
        "expectedDays": 287,
        "coveredDays": 287,
        "percent": 100.0,
        "rows": 3157,
        "feeRows": 15470,
        "productRows": 27132
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "185 402 строк, 106 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 38,
          "detail": "7,2 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,6 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 33,
          "detail": "9,2 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 89,
          "detail": "9,5 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 610,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,5 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 545 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/38772379032"
    },
    {
      "id": "38681399168",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-15T04:25:46Z",
      "finishedAt": "2026-10-15T05:00:58Z",
      "durationSec": 2112,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-14"
      },
      "coverage": {
        "expectedDays": 287,
        "coveredDays": 287,
        "percent": 100.0,
        "rows": 3157,
        "feeRows": 15403,
        "productRows": 27132
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 128,
          "detail": "185 402 строк, 106 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 49,
          "detail": "7,2 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,6 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 43,
          "detail": "9,1 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 103,
          "detail": "9,5 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 1769,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,5 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 543 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/38681399168"
    },
    {
      "id": "38603217983",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-14T17:02:28Z",
      "finishedAt": "2026-10-14T17:18:33Z",
      "durationSec": 965,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-13"
      },
      "coverage": {
        "expectedDays": 286,
        "coveredDays": 286,
        "percent": 100.0,
        "rows": 3146,
        "feeRows": 15403,
        "productRows": 27132
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 156,
          "detail": "184 756 строк, 106 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 48,
          "detail": "7,2 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,6 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 43,
          "detail": "9,1 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 89,
          "detail": "9,5 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 612,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,5 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 543 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/38603217983"
    },
    {
      "id": "38512826369",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-14T04:43:07Z",
      "finishedAt": "2026-10-14T05:18:31Z",
      "durationSec": 2124,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-13"
      },
      "coverage": {
        "expectedDays": 286,
        "coveredDays": 286,
        "percent": 100.0,
        "rows": 3146,
        "feeRows": 15348,
        "productRows": 27132
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "184 756 строк, 106 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 49,
          "detail": "7,2 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,6 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 44,
          "detail": "9,1 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 90,
          "detail": "9,5 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 1820,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,5 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 541 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/38512826369"
    },
    {
      "id": "38452930084",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-13T19:12:00Z",
      "finishedAt": "2026-10-13T19:27:41Z",
      "durationSec": 941,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-12"
      },
      "coverage": {
        "expectedDays": 285,
        "coveredDays": 285,
        "percent": 100.0,
        "rows": 3135,
        "feeRows": 15344,
        "productRows": 27132
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "184 110 строк, 106 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 30,
          "detail": "7,2 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,6 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 26,
          "detail": "9,1 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 161,
          "detail": "9,5 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 613,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,5 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 541 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/38452930084"
    },
    {
      "id": "38358026485",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-13T06:40:25Z",
      "finishedAt": "2026-10-13T06:55:03Z",
      "durationSec": 878,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-12"
      },
      "coverage": {
        "expectedDays": 285,
        "coveredDays": 285,
        "percent": 100.0,
        "rows": 3135,
        "feeRows": 15305,
        "productRows": 27132
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "184 110 строк, 105 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 47,
          "detail": "7,2 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,6 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 41,
          "detail": "9,1 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "failed",
          "durationSec": 32,
          "detail": "Отчёт B072PPT9V3 B0DMTJXH9W B0854MW97N B07JZCWJMW B07PPXKJPQ B0DJ1DGY6J B0F63Q4BLX B0933B1NKB B0DMTMHVK4 B0FVG9MZR8 B0DNT4FNZ9 B0933F6ZWD B08NCRRM6M B0FNX21TZF B0F79C4Y9C B0GGJ6VRCQ B0DNTPCLRN B0933DBFMS за 2026-10-04..2026-10-10 завершился со статусом FATAL"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 641,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,1 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 464 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/38358026485"
    },
    {
      "id": "38309220817",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-12T21:13:06Z",
      "finishedAt": "2026-10-12T21:28:11Z",
      "durationSec": 905,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-11"
      },
      "coverage": {
        "expectedDays": 284,
        "coveredDays": 284,
        "percent": 100.0,
        "rows": 3124,
        "feeRows": 15288,
        "productRows": 26486
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "183 464 строк, 105 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 48,
          "detail": "7,1 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 42,
          "detail": "9,0 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 90,
          "detail": "9,3 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 612,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,4 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 524 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/38309220817"
    },
    {
      "id": "38209365335",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-12T05:45:52Z",
      "finishedAt": "2026-10-12T06:01:09Z",
      "durationSec": 917,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-11"
      },
      "coverage": {
        "expectedDays": 284,
        "coveredDays": 284,
        "percent": 100.0,
        "rows": 3124,
        "feeRows": 15240,
        "productRows": 26486
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "183 464 строк, 105 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 48,
          "detail": "7,1 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 42,
          "detail": "9,0 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 100,
          "detail": "9,3 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 611,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,4 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 523 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/38209365335"
    },
    {
      "id": "38160541638",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-11T17:39:15Z",
      "finishedAt": "2026-10-11T18:03:17Z",
      "durationSec": 1442,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-10"
      },
      "coverage": {
        "expectedDays": 283,
        "coveredDays": 283,
        "percent": 100.0,
        "rows": 3113,
        "feeRows": 15234,
        "productRows": 26486
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 127,
          "detail": "182 818 строк, 105 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 28,
          "detail": "7,1 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 25,
          "detail": "9,0 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "failed",
          "durationSec": 636,
          "detail": "Отчёт B072PPT9V3 B0DMTJXH9W B0854MW97N B07JZCWJMW B07PPXKJPQ B0DJ1DGY6J B0F63Q4BLX B0933B1NKB B0DMTMHVK4 B0FVG9MZR8 B0DNT4FNZ9 B0933F6ZWD B08NCRRM6M B0FNX21TZF B0F79C4Y9C B0GGJ6VRCQ B0DNTPCLRN B0933DBFMS за 2026-09-20..2026-09-26 не собрался за отведённое время"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 610,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,0 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 453 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/38160541638"
    },
    {
      "id": "38115277932",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-11T05:35:35Z",
      "finishedAt": "2026-10-11T05:51:41Z",
      "durationSec": 966,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-10"
      },
      "coverage": {
        "expectedDays": 283,
        "coveredDays": 283,
        "percent": 100.0,
        "rows": 3113,
        "feeRows": 15186,
        "productRows": 26486
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "182 818 строк, 105 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 47,
          "detail": "7,1 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 41,
          "detail": "9,0 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 159,
          "detail": "9,3 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 609,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,3 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 521 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/38115277932"
    },
    {
      "id": "38071135310",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-10T17:17:40Z",
      "finishedAt": "2026-10-10T17:32:22Z",
      "durationSec": 882,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-09"
      },
      "coverage": {
        "expectedDays": 282,
        "coveredDays": 282,
        "percent": 100.0,
        "rows": 3102,
        "feeRows": 15183,
        "productRows": 26486
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "182 172 строк, 104 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 31,
          "detail": "7,1 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 27,
          "detail": "9,0 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 100,
          "detail": "9,3 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 610,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,3 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 521 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/38071135310"
    },
    {
      "id": "38028298916",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-10T05:40:29Z",
      "finishedAt": "2026-10-10T05:55:15Z",
      "durationSec": 886,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-09"
      },
      "coverage": {
        "expectedDays": 282,
        "coveredDays": 282,
        "percent": 100.0,
        "rows": 3102,
        "feeRows": 15129,
        "productRows": 26486
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "182 172 строк, 104 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 32,
          "detail": "7,1 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 27,
          "detail": "9,0 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 100,
          "detail": "9,3 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 611,
          "detail": "позиций 26, единиц за порогом 3"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,3 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 520 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/38028298916"
    },
    {
      "id": "37972324060",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-09T18:18:16Z",
      "finishedAt": "2026-10-09T18:33:53Z",
      "durationSec": 937,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-08"
      },
      "coverage": {
        "expectedDays": 281,
        "coveredDays": 281,
        "percent": 100.0,
        "rows": 3091,
        "feeRows": 15123,
        "productRows": 26486
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 127,
          "detail": "181 526 строк, 104 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 45,
          "detail": "7,1 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 41,
          "detail": "9,0 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 91,
          "detail": "9,3 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 614,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,3 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 519 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/37972324060"
    },
    {
      "id": "37891069750",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-09T05:57:42Z",
      "finishedAt": "2026-10-09T06:12:52Z",
      "durationSec": 910,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-08"
      },
      "coverage": {
        "expectedDays": 281,
        "coveredDays": 281,
        "percent": 100.0,
        "rows": 3091,
        "feeRows": 15068,
        "productRows": 26486
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "181 526 строк, 104 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 49,
          "detail": "7,1 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 42,
          "detail": "8,9 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 90,
          "detail": "9,3 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 612,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,3 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 518 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/37891069750"
    },
    {
      "id": "37826998798",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-08T18:47:33Z",
      "finishedAt": "2026-10-08T19:03:32Z",
      "durationSec": 959,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-07"
      },
      "coverage": {
        "expectedDays": 280,
        "coveredDays": 280,
        "percent": 100.0,
        "rows": 3080,
        "feeRows": 15064,
        "productRows": 26486
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "180 880 строк, 104 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 47,
          "detail": "7,1 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 41,
          "detail": "8,9 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 150,
          "detail": "9,3 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 610,
          "detail": "позиций 26, единиц за порогом 3"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,3 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 517 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/37826998798"
    },
    {
      "id": "37734530633",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-08T05:52:00Z",
      "finishedAt": "2026-10-08T06:06:27Z",
      "durationSec": 867,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-07"
      },
      "coverage": {
        "expectedDays": 280,
        "coveredDays": 280,
        "percent": 100.0,
        "rows": 3080,
        "feeRows": 15008,
        "productRows": 26486
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "180 880 строк, 104 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 20,
          "detail": "7,1 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 18,
          "detail": "8,9 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 110,
          "detail": "9,3 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 609,
          "detail": "позиций 26, единиц за порогом 3"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,3 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 516 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/37734530633"
    },
    {
      "id": "37669925620",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-07T18:50:46Z",
      "finishedAt": "2026-10-07T19:05:52Z",
      "durationSec": 906,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-06"
      },
      "coverage": {
        "expectedDays": 279,
        "coveredDays": 279,
        "percent": 100.0,
        "rows": 3069,
        "feeRows": 15001,
        "productRows": 26486
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "180 234 строк, 103 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 32,
          "detail": "7,1 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 28,
          "detail": "8,9 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 120,
          "detail": "9,3 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 611,
          "detail": "позиций 26, единиц за порогом 3"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,3 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 515 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/37669925620"
    },
    {
      "id": "37577875110",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-07T05:45:14Z",
      "finishedAt": "2026-10-07T05:59:54Z",
      "durationSec": 880,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-06"
      },
      "coverage": {
        "expectedDays": 279,
        "coveredDays": 279,
        "percent": 100.0,
        "rows": 3069,
        "feeRows": 14947,
        "productRows": 26486
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "180 234 строк, 103 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 30,
          "detail": "7,0 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 27,
          "detail": "8,9 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 101,
          "detail": "9,3 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 610,
          "detail": "позиций 26, единиц за порогом 3"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,3 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 513 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/37577875110"
    },
    {
      "id": "37510119895",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-06T18:17:17Z",
      "finishedAt": "2026-10-06T18:33:39Z",
      "durationSec": 982,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-05"
      },
      "coverage": {
        "expectedDays": 278,
        "coveredDays": 278,
        "percent": 100.0,
        "rows": 3058,
        "feeRows": 14941,
        "productRows": 26486
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "179 588 строк, 103 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 47,
          "detail": "7,0 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 42,
          "detail": "8,9 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 161,
          "detail": "9,3 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 611,
          "detail": "позиций 26, единиц за порогом 3"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,3 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 512 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/37510119895"
    },
    {
      "id": "37422267960",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-06T06:10:14Z",
      "finishedAt": "2026-10-06T06:24:13Z",
      "durationSec": 839,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-05"
      },
      "coverage": {
        "expectedDays": 278,
        "coveredDays": 278,
        "percent": 100.0,
        "rows": 3058,
        "feeRows": 14875,
        "productRows": 26486
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 95,
          "detail": "179 588 строк, 102 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 46,
          "detail": "7,0 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,4 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 41,
          "detail": "8,9 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "failed",
          "durationSec": 32,
          "detail": "Отчёт B072PPT9V3 B0DMTJXH9W B0854MW97N B07JZCWJMW B07PPXKJPQ B0DJ1DGY6J B0F63Q4BLX B0933B1NKB B0DMTMHVK4 B0FVG9MZR8 B0DNT4FNZ9 B0933F6ZWD B08NCRRM6M B0FNX21TZF B0F79C4Y9C B0GGJ6VRCQ B0DNTPCLRN B0933DBFMS за 2026-09-27..2026-10-03 завершился со статусом FATAL"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 610,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,9 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 434 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/37422267960"
    },
    {
      "id": "37267706894",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-05T05:25:18Z",
      "finishedAt": "2026-10-05T05:40:15Z",
      "durationSec": 897,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-04"
      },
      "coverage": {
        "expectedDays": 277,
        "coveredDays": 277,
        "percent": 100.0,
        "rows": 3047,
        "feeRows": 14807,
        "productRows": 25840
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 95,
          "detail": "178 942 строк, 102 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 46,
          "detail": "6,9 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,3 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 41,
          "detail": "8,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 88,
          "detail": "9,1 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 609,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,1 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 491 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/37267706894"
    },
    {
      "id": "37218120080",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-04T16:48:26Z",
      "finishedAt": "2026-10-04T17:03:17Z",
      "durationSec": 891,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-03"
      },
      "coverage": {
        "expectedDays": 276,
        "coveredDays": 276,
        "percent": 100.0,
        "rows": 3036,
        "feeRows": 14807,
        "productRows": 25840
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 95,
          "detail": "178 296 строк, 102 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 45,
          "detail": "6,9 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,3 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 40,
          "detail": "8,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 88,
          "detail": "9,1 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 608,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,1 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 491 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/37218120080"
    },
    {
      "id": "37180628887",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-04T05:41:50Z",
      "finishedAt": "2026-10-04T05:57:39Z",
      "durationSec": 949,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-03"
      },
      "coverage": {
        "expectedDays": 276,
        "coveredDays": 276,
        "percent": 100.0,
        "rows": 3036,
        "feeRows": 9050,
        "productRows": 25840
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 126,
          "detail": "178 296 строк, 92 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 20,
          "detail": "6,3 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,7 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 18,
          "detail": "8,1 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 160,
          "detail": "8,5 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 609,
          "detail": "позиций 26, единиц за порогом 3"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,5 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 410 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/37180628887"
    },
    {
      "id": "37135789161",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-03T16:09:12Z",
      "finishedAt": "2026-10-03T16:23:24Z",
      "durationSec": 852,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-02"
      },
      "coverage": {
        "expectedDays": 275,
        "coveredDays": 275,
        "percent": 100.0,
        "rows": 3025,
        "feeRows": 9046,
        "productRows": 25840
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "177 650 строк, 91 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 22,
          "detail": "6,3 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,7 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 21,
          "detail": "8,1 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 90,
          "detail": "8,5 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 609,
          "detail": "позиций 26, единиц за порогом 3"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,5 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 410 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/37135789161"
    },
    {
      "id": "37098818758",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-03T05:07:51Z",
      "finishedAt": "2026-10-03T05:23:06Z",
      "durationSec": 915,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-02"
      },
      "coverage": {
        "expectedDays": 275,
        "coveredDays": 275,
        "percent": 100.0,
        "rows": 3025,
        "feeRows": 9017,
        "productRows": 25840
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 95,
          "detail": "177 650 строк, 91 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 44,
          "detail": "6,3 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,7 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 40,
          "detail": "8,1 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 108,
          "detail": "8,4 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 609,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,5 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 408 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/37098818758"
    },
    {
      "id": "37043274320",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-02T17:49:06Z",
      "finishedAt": "2026-10-02T18:03:58Z",
      "durationSec": 892,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-01"
      },
      "coverage": {
        "expectedDays": 274,
        "coveredDays": 274,
        "percent": 100.0,
        "rows": 3014,
        "feeRows": 14696,
        "productRows": 25840
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 95,
          "detail": "177 004 строк, 101 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 46,
          "detail": "6,9 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,3 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 40,
          "detail": "8,7 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 88,
          "detail": "9,1 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 609,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,1 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 488 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/37043274320"
    },
    {
      "id": "36968827127",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-02T05:25:03Z",
      "finishedAt": "2026-10-02T05:40:19Z",
      "durationSec": 916,
      "period": {
        "from": "2026-01-01",
        "to": "2026-10-01"
      },
      "coverage": {
        "expectedDays": 274,
        "coveredDays": 274,
        "percent": 100.0,
        "rows": 3014,
        "feeRows": 14629,
        "productRows": 25800
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 95,
          "detail": "176 730 строк, 101 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 47,
          "detail": "6,9 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,3 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 40,
          "detail": "8,7 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 109,
          "detail": "9,1 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 610,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,1 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 484 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/36968827127"
    },
    {
      "id": "36906361076",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-01T18:22:43Z",
      "finishedAt": "2026-10-01T18:39:03Z",
      "durationSec": 980,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-30"
      },
      "coverage": {
        "expectedDays": 273,
        "coveredDays": 273,
        "percent": 100.0,
        "rows": 3003,
        "feeRows": 14629,
        "productRows": 25800
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "176 085 строк, 101 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 47,
          "detail": "6,9 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,3 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 40,
          "detail": "8,7 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 163,
          "detail": "9,1 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 614,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,1 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 484 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/36906361076"
    },
    {
      "id": "36820852392",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-10-01T05:39:56Z",
      "finishedAt": "2026-10-01T05:55:48Z",
      "durationSec": 952,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-30"
      },
      "coverage": {
        "expectedDays": 273,
        "coveredDays": 273,
        "percent": 100.0,
        "rows": 3003,
        "feeRows": 14576,
        "productRows": 25800
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 128,
          "detail": "176 085 строк, 101 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 48,
          "detail": "6,9 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,3 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 40,
          "detail": "8,7 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 101,
          "detail": "9,1 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 613,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,1 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 483 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/36820852392"
    },
    {
      "id": "36755148071",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-30T17:57:52Z",
      "finishedAt": "2026-09-30T18:13:19Z",
      "durationSec": 927,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-29"
      },
      "coverage": {
        "expectedDays": 272,
        "coveredDays": 272,
        "percent": 100.0,
        "rows": 2992,
        "feeRows": 14570,
        "productRows": 25800
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "175 440 строк, 100 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 41,
          "detail": "6,9 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,3 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 35,
          "detail": "8,7 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 111,
          "detail": "9,0 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 615,
          "detail": "позиций 25, единиц за порогом 139"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,1 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 482 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/36755148071"
    },
    {
      "id": "36673166147",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-30T05:23:23Z",
      "finishedAt": "2026-09-30T05:38:04Z",
      "durationSec": 881,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-29"
      },
      "coverage": {
        "expectedDays": 272,
        "coveredDays": 272,
        "percent": 100.0,
        "rows": 2992,
        "feeRows": 14503,
        "productRows": 25800
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "175 440 строк, 100 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 39,
          "detail": "6,9 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,3 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 33,
          "detail": "8,7 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 89,
          "detail": "9,0 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 609,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,1 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 480 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/36673166147"
    },
    {
      "id": "36609122728",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-29T18:01:54Z",
      "finishedAt": "2026-09-29T18:16:19Z",
      "durationSec": 865,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-28"
      },
      "coverage": {
        "expectedDays": 271,
        "coveredDays": 271,
        "percent": 100.0,
        "rows": 2981,
        "feeRows": 14497,
        "productRows": 25800
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "174 795 строк, 100 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 29,
          "detail": "6,9 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,3 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 25,
          "detail": "8,7 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 90,
          "detail": "9,0 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 610,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,1 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 480 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/36609122728"
    },
    {
      "id": "36526842064",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-29T05:35:04Z",
      "finishedAt": "2026-09-29T05:52:29Z",
      "durationSec": 1045,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-28"
      },
      "coverage": {
        "expectedDays": 271,
        "coveredDays": 271,
        "percent": 100.0,
        "rows": 2981,
        "feeRows": 14447,
        "productRows": 25760
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 158,
          "detail": "174 524 строк, 100 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 46,
          "detail": "6,8 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,2 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 39,
          "detail": "8,6 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 163,
          "detail": "9,0 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 614,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "9,0 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 473 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/36526842064"
    },
    {
      "id": "36473392658",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-28T19:36:28Z",
      "finishedAt": "2026-09-28T19:50:50Z",
      "durationSec": 862,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-27"
      },
      "coverage": {
        "expectedDays": 270,
        "coveredDays": 270,
        "percent": 100.0,
        "rows": 2970,
        "feeRows": 14388,
        "productRows": 25116
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 66,
          "detail": "173 880 строк, 99 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 43,
          "detail": "6,7 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,1 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 36,
          "detail": "8,5 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 89,
          "detail": "8,9 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 610,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,9 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 462 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/36473392658"
    },
    {
      "id": "36380924089",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-28T05:12:54Z",
      "finishedAt": "2026-09-28T05:27:48Z",
      "durationSec": 894,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-27"
      },
      "coverage": {
        "expectedDays": 270,
        "coveredDays": 270,
        "percent": 100.0,
        "rows": 2970,
        "feeRows": 14351,
        "productRows": 25116
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "173 880 строк, 99 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 26,
          "detail": "6,7 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,1 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 25,
          "detail": "8,5 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 89,
          "detail": "8,9 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 640,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,9 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 461 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/36380924089"
    },
    {
      "id": "36334893092",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-27T16:53:31Z",
      "finishedAt": "2026-09-27T17:08:31Z",
      "durationSec": 900,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-26"
      },
      "coverage": {
        "expectedDays": 269,
        "coveredDays": 269,
        "percent": 100.0,
        "rows": 2959,
        "feeRows": 14351,
        "productRows": 25116
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 95,
          "detail": "173 236 строк, 99 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 47,
          "detail": "6,7 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,1 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 41,
          "detail": "8,5 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 89,
          "detail": "8,9 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 610,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,9 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 461 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/36334893092"
    },
    {
      "id": "36296388946",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-27T05:09:42Z",
      "finishedAt": "2026-09-27T05:25:38Z",
      "durationSec": 956,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-26"
      },
      "coverage": {
        "expectedDays": 269,
        "coveredDays": 269,
        "percent": 100.0,
        "rows": 2959,
        "feeRows": 14317,
        "productRows": 25116
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "173 236 строк, 99 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 47,
          "detail": "6,7 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,1 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 41,
          "detail": "8,5 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 142,
          "detail": "8,9 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 613,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,9 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 459 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/36296388946"
    },
    {
      "id": "36254891970",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-26T16:17:00Z",
      "finishedAt": "2026-09-26T16:32:13Z",
      "durationSec": 913,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-25"
      },
      "coverage": {
        "expectedDays": 268,
        "coveredDays": 268,
        "percent": 100.0,
        "rows": 2948,
        "feeRows": 14317,
        "productRows": 25116
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 95,
          "detail": "172 592 строк, 99 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 44,
          "detail": "6,7 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,1 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 38,
          "detail": "8,5 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 109,
          "detail": "8,8 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 609,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,9 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 459 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/36254891970"
    },
    {
      "id": "36218848057",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-26T04:47:03Z",
      "finishedAt": "2026-09-26T05:02:11Z",
      "durationSec": 908,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-25"
      },
      "coverage": {
        "expectedDays": 268,
        "coveredDays": 268,
        "percent": 100.0,
        "rows": 2948,
        "feeRows": 14242,
        "productRows": 25077
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "172 324 строк, 99 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 46,
          "detail": "6,7 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,1 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 40,
          "detail": "8,5 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 99,
          "detail": "8,8 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 609,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,9 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 457 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/36218848057"
    },
    {
      "id": "36164715228",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-25T17:03:39Z",
      "finishedAt": "2026-09-25T17:18:03Z",
      "durationSec": 864,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-24"
      },
      "coverage": {
        "expectedDays": 267,
        "coveredDays": 267,
        "percent": 100.0,
        "rows": 2937,
        "feeRows": 14242,
        "productRows": 25077
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 65,
          "detail": "171 681 строк, 98 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 45,
          "detail": "6,7 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,1 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 40,
          "detail": "8,5 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 89,
          "detail": "8,8 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 609,
          "detail": "позиций 26, единиц за порогом 3"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 456 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/36164715228"
    },
    {
      "id": "36095753442",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-25T04:45:53Z",
      "finishedAt": "2026-09-25T05:00:34Z",
      "durationSec": 881,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-24"
      },
      "coverage": {
        "expectedDays": 267,
        "coveredDays": 267,
        "percent": 100.0,
        "rows": 2937,
        "feeRows": 14221,
        "productRows": 25077
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 65,
          "detail": "171 681 строк, 98 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 45,
          "detail": "6,7 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,1 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 40,
          "detail": "8,5 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 98,
          "detail": "8,8 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 609,
          "detail": "позиций 26, единиц за порогом 3"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 455 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/36095753442"
    },
    {
      "id": "36031563966",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-24T17:02:55Z",
      "finishedAt": "2026-09-24T17:18:51Z",
      "durationSec": 956,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-23"
      },
      "coverage": {
        "expectedDays": 266,
        "coveredDays": 266,
        "percent": 100.0,
        "rows": 2926,
        "feeRows": 14221,
        "productRows": 25077
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "171 038 строк, 98 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 36,
          "detail": "6,7 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,1 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 30,
          "detail": "8,5 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 162,
          "detail": "8,8 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 612,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 454 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/36031563966"
    },
    {
      "id": "35956305671",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-24T04:35:39Z",
      "finishedAt": "2026-09-24T04:50:53Z",
      "durationSec": 914,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-23"
      },
      "coverage": {
        "expectedDays": 266,
        "coveredDays": 266,
        "percent": 100.0,
        "rows": 2926,
        "feeRows": 14154,
        "productRows": 25077
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 95,
          "detail": "171 038 строк, 98 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 35,
          "detail": "6,7 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,1 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 31,
          "detail": "8,5 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 99,
          "detail": "8,8 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 639,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 453 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/35956305671"
    },
    {
      "id": "35891173790",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-23T16:47:32Z",
      "finishedAt": "2026-09-23T17:02:06Z",
      "durationSec": 874,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-22"
      },
      "coverage": {
        "expectedDays": 265,
        "coveredDays": 265,
        "percent": 100.0,
        "rows": 2915,
        "feeRows": 14154,
        "productRows": 25077
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 66,
          "detail": "170 395 строк, 98 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 46,
          "detail": "6,7 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,1 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 41,
          "detail": "8,5 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 91,
          "detail": "8,8 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 612,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 452 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/35891173790"
    },
    {
      "id": "35819033145",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-23T04:36:47Z",
      "finishedAt": "2026-09-23T04:51:48Z",
      "durationSec": 901,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-22"
      },
      "coverage": {
        "expectedDays": 265,
        "coveredDays": 265,
        "percent": 100.0,
        "rows": 2915,
        "feeRows": 14097,
        "productRows": 25038
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 95,
          "detail": "170 130 строк, 97 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 45,
          "detail": "6,7 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,1 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 40,
          "detail": "8,4 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 98,
          "detail": "8,8 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 609,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 450 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/35819033145"
    },
    {
      "id": "35756626091",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-22T16:49:54Z",
      "finishedAt": "2026-09-22T17:05:15Z",
      "durationSec": 921,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-21"
      },
      "coverage": {
        "expectedDays": 264,
        "coveredDays": 264,
        "percent": 100.0,
        "rows": 2904,
        "feeRows": 14097,
        "productRows": 25038
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "169 488 строк, 97 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 43,
          "detail": "6,7 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,1 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 39,
          "detail": "8,4 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 111,
          "detail": "8,8 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 613,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 3,
          "detail": "1 449 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/35756626091"
    },
    {
      "id": "35687912890",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-22T04:42:48Z",
      "finishedAt": "2026-09-22T04:58:14Z",
      "durationSec": 926,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-21"
      },
      "coverage": {
        "expectedDays": 264,
        "coveredDays": 264,
        "percent": 100.0,
        "rows": 2904,
        "feeRows": 14027,
        "productRows": 24999
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "169 224 строк, 97 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 36,
          "detail": "6,6 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,1 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 34,
          "detail": "8,4 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 130,
          "detail": "8,7 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 611,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 442 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/35687912890"
    },
    {
      "id": "35636709270",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-21T18:10:51Z",
      "finishedAt": "2026-09-21T18:26:26Z",
      "durationSec": 935,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-20"
      },
      "coverage": {
        "expectedDays": 263,
        "coveredDays": 263,
        "percent": 100.0,
        "rows": 2893,
        "feeRows": 14001,
        "productRows": 24358
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 157,
          "detail": "168 583 строк, 96 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 26,
          "detail": "6,5 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 24,
          "detail": "8,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 100,
          "detail": "8,6 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 611,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,7 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 435 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/35636709270"
    },
    {
      "id": "35562145492",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-21T04:45:30Z",
      "finishedAt": "2026-09-21T05:00:51Z",
      "durationSec": 921,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-20"
      },
      "coverage": {
        "expectedDays": 263,
        "coveredDays": 263,
        "percent": 100.0,
        "rows": 2893,
        "feeRows": 13969,
        "productRows": 24358
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "168 583 строк, 96 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 37,
          "detail": "6,5 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 35,
          "detail": "8,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 121,
          "detail": "8,6 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 611,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,7 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 434 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/35562145492"
    },
    {
      "id": "35521199300",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-20T15:57:53Z",
      "finishedAt": "2026-09-20T16:12:55Z",
      "durationSec": 902,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-19"
      },
      "coverage": {
        "expectedDays": 262,
        "coveredDays": 262,
        "percent": 100.0,
        "rows": 2882,
        "feeRows": 13966,
        "productRows": 24358
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "167 942 строк, 96 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 29,
          "detail": "6,5 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 27,
          "detail": "8,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 120,
          "detail": "8,6 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 610,
          "detail": "позиций 25, единиц за порогом 32"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,6 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 434 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/35521199300"
    },
    {
      "id": "35489943243",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-20T04:45:36Z",
      "finishedAt": "2026-09-20T05:01:08Z",
      "durationSec": 932,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-19"
      },
      "coverage": {
        "expectedDays": 262,
        "coveredDays": 262,
        "percent": 100.0,
        "rows": 2882,
        "feeRows": 13934,
        "productRows": 24358
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "167 942 строк, 96 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 43,
          "detail": "6,5 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 40,
          "detail": "8,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 121,
          "detail": "8,6 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 613,
          "detail": "позиций 25, единиц за порогом 0"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,6 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 432 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/35489943243"
    },
    {
      "id": "35452966710",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-19T15:48:43Z",
      "finishedAt": "2026-09-19T16:03:43Z",
      "durationSec": 900,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-18"
      },
      "coverage": {
        "expectedDays": 261,
        "coveredDays": 261,
        "percent": 100.0,
        "rows": 2871,
        "feeRows": 13934,
        "productRows": 24358
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 127,
          "detail": "167 301 строк, 96 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 23,
          "detail": "6,5 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 21,
          "detail": "8,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 100,
          "detail": "8,6 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 610,
          "detail": "позиций 25, единиц за порогом 22"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,6 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 432 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/35452966710"
    },
    {
      "id": "35421391820",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-19T04:28:52Z",
      "finishedAt": "2026-09-19T04:49:06Z",
      "durationSec": 1214,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-18"
      },
      "coverage": {
        "expectedDays": 261,
        "coveredDays": 261,
        "percent": 100.0,
        "rows": 2871,
        "feeRows": 13871,
        "productRows": 24358
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "167 301 строк, 96 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 43,
          "detail": "6,5 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 40,
          "detail": "8,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 132,
          "detail": "8,6 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 887,
          "detail": "позиций 25, единиц за порогом 69"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,6 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 431 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/35421391820"
    },
    {
      "id": "35367710365",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-18T16:18:47Z",
      "finishedAt": "2026-09-18T16:33:01Z",
      "durationSec": 854,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-17"
      },
      "coverage": {
        "expectedDays": 260,
        "coveredDays": 260,
        "percent": 100.0,
        "rows": 2860,
        "feeRows": 13871,
        "productRows": 24358
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "166 660 строк, 95 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 21,
          "detail": "6,5 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 18,
          "detail": "8,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 90,
          "detail": "8,6 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 610,
          "detail": "позиций 25, единиц за порогом 188"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,6 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 431 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/35367710365"
    },
    {
      "id": "35307319357",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-18T04:32:00Z",
      "finishedAt": "2026-09-18T04:50:55Z",
      "durationSec": 1135,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-17"
      },
      "coverage": {
        "expectedDays": 260,
        "coveredDays": 260,
        "percent": 100.0,
        "rows": 2860,
        "feeRows": 13810,
        "productRows": 24358
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "166 660 строк, 95 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 44,
          "detail": "6,5 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 39,
          "detail": "8,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 180,
          "detail": "8,6 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 760,
          "detail": "позиций 25, единиц за порогом 265"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,6 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 429 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/35307319357"
    },
    {
      "id": "35249147451",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-17T16:51:28Z",
      "finishedAt": "2026-09-17T17:06:35Z",
      "durationSec": 907,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-16"
      },
      "coverage": {
        "expectedDays": 259,
        "coveredDays": 259,
        "percent": 100.0,
        "rows": 2849,
        "feeRows": 13810,
        "productRows": 24358
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 95,
          "detail": "166 019 строк, 95 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 34,
          "detail": "6,5 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 31,
          "detail": "8,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 120,
          "detail": "8,6 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 611,
          "detail": "позиций 25, единиц за порогом 404"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,6 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 429 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/35249147451"
    },
    {
      "id": "35183022952",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-17T04:44:01Z",
      "finishedAt": "2026-09-17T04:59:52Z",
      "durationSec": 951,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-16"
      },
      "coverage": {
        "expectedDays": 259,
        "coveredDays": 259,
        "percent": 100.0,
        "rows": 2849,
        "feeRows": 13757,
        "productRows": 24358
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 95,
          "detail": "166 019 строк, 95 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 44,
          "detail": "6,5 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 39,
          "detail": "8,2 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 88,
          "detail": "8,6 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 670,
          "detail": "позиций 25, единиц за порогом 404"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,6 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 427 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/35183022952"
    },
    {
      "id": "35123839951",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-16T16:44:50Z",
      "finishedAt": "2026-09-16T17:00:23Z",
      "durationSec": 933,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-15"
      },
      "coverage": {
        "expectedDays": 258,
        "coveredDays": 258,
        "percent": 100.0,
        "rows": 2838,
        "feeRows": 13757,
        "productRows": 24358
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 95,
          "detail": "165 378 строк, 95 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 41,
          "detail": "6,5 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 38,
          "detail": "8,2 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 132,
          "detail": "8,6 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 609,
          "detail": "позиций 25, единиц за порогом 500"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,6 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 427 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/35123839951"
    },
    {
      "id": "35056542973",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-16T04:41:06Z",
      "finishedAt": "2026-09-16T04:57:01Z",
      "durationSec": 955,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-15"
      },
      "coverage": {
        "expectedDays": 258,
        "coveredDays": 258,
        "percent": 100.0,
        "rows": 2838,
        "feeRows": 13691,
        "productRows": 24358
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 125,
          "detail": "165 378 строк, 95 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 43,
          "detail": "6,5 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 39,
          "detail": "8,2 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 89,
          "detail": "8,6 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 640,
          "detail": "позиций 25, единиц за порогом 500"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,6 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 425 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/35056542973"
    },
    {
      "id": "34997546505",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-15T16:50:48Z",
      "finishedAt": "2026-09-15T17:14:45Z",
      "durationSec": 1437,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-14"
      },
      "coverage": {
        "expectedDays": 257,
        "coveredDays": 257,
        "percent": 100.0,
        "rows": 2827,
        "feeRows": 13691,
        "productRows": 24358
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 158,
          "detail": "164 737 строк, 94 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 20,
          "detail": "6,5 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 17,
          "detail": "8,2 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "failed",
          "durationSec": 616,
          "detail": "Отчёт B072PPT9V3 B0DMTJXH9W B0854MW97N B07JZCWJMW B07PPXKJPQ B0DJ1DGY6J B0F63Q4BLX B0933B1NKB B0DMTMHVK4 B0FVG9MZR8 B0DNT4FNZ9 B0933F6ZWD B08NCRRM6M B0FNX21TZF B0F79C4Y9C B0GGJ6VRCQ B0DNTPCLRN B0933DBFMS за 2026-09-06..2026-09-12 не собрался за отведённое время"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 610,
          "detail": "позиций 25, единиц за порогом 589"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 359 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/34997546505"
    },
    {
      "id": "34929997680",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-15T04:44:43Z",
      "finishedAt": "2026-09-15T05:00:31Z",
      "durationSec": 948,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-14"
      },
      "coverage": {
        "expectedDays": 257,
        "coveredDays": 257,
        "percent": 100.0,
        "rows": 2827,
        "feeRows": 13639,
        "productRows": 24358
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "164 737 строк, 94 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 43,
          "detail": "6,5 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,9 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 40,
          "detail": "8,2 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 133,
          "detail": "8,5 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 614,
          "detail": "позиций 25, единиц за порогом 589"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,6 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 418 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/34929997680"
    },
    {
      "id": "34878415317",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-14T18:02:58Z",
      "finishedAt": "2026-09-14T18:18:04Z",
      "durationSec": 906,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-13"
      },
      "coverage": {
        "expectedDays": 256,
        "coveredDays": 256,
        "percent": 100.0,
        "rows": 2816,
        "feeRows": 13639,
        "productRows": 23717
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "164 096 строк, 94 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 34,
          "detail": "6,4 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,8 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 30,
          "detail": "8,1 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 119,
          "detail": "8,4 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 609,
          "detail": "позиций 25, единиц за порогом 639"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,5 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 408 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/34878415317"
    },
    {
      "id": "34807183085",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-14T04:53:20Z",
      "finishedAt": "2026-09-14T05:08:51Z",
      "durationSec": 931,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-13"
      },
      "coverage": {
        "expectedDays": 256,
        "coveredDays": 256,
        "percent": 100.0,
        "rows": 2816,
        "feeRows": 13582,
        "productRows": 23717
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 127,
          "detail": "164 096 строк, 94 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 42,
          "detail": "6,4 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,8 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 39,
          "detail": "8,1 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 91,
          "detail": "8,4 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 614,
          "detail": "позиций 26, единиц за порогом 648"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,4 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 407 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/34807183085"
    },
    {
      "id": "34767696872",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-14T04:37:12Z",
      "finishedAt": "2026-09-14T04:53:08Z",
      "durationSec": 956,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-13"
      },
      "coverage": {
        "expectedDays": 256,
        "coveredDays": 256,
        "percent": 100.0,
        "rows": 2816,
        "feeRows": 13582,
        "productRows": 23717
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 97,
          "detail": "164 096 строк, 94 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 28,
          "detail": "6,4 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,8 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 26,
          "detail": "8,1 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 141,
          "detail": "8,4 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 641,
          "detail": "позиций 26, единиц за порогом 648"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,4 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 407 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/34767696872"
    },
    {
      "id": "34702282767",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-12T15:27:26Z",
      "finishedAt": "2026-09-12T15:42:38Z",
      "durationSec": 912,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-11"
      },
      "coverage": {
        "expectedDays": 254,
        "coveredDays": 254,
        "percent": 100.0,
        "rows": 2794,
        "feeRows": 13526,
        "productRows": 23717
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "162 814 строк, 93 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 43,
          "detail": "6,3 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,7 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 39,
          "detail": "8,1 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 108,
          "detail": "8,4 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 609,
          "detail": "позиций 25, единиц за порогом 810"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,4 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 405 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/34702282767"
    },
    {
      "id": "34672940805",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-12T04:25:04Z",
      "finishedAt": "2026-09-12T04:44:09Z",
      "durationSec": 1145,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-11"
      },
      "coverage": {
        "expectedDays": 254,
        "coveredDays": 254,
        "percent": 100.0,
        "rows": 2794,
        "feeRows": 13475,
        "productRows": 23717
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 96,
          "detail": "162 814 строк, 93 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 43,
          "detail": "6,3 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,7 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 38,
          "detail": "8,1 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 99,
          "detail": "8,4 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 850,
          "detail": "позиций 26, единиц за порогом 846"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,4 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 404 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/34672940805"
    },
    {
      "id": "34621619429",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-11T16:22:41Z",
      "finishedAt": "2026-09-11T16:52:13Z",
      "durationSec": 1772,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-10"
      },
      "coverage": {
        "expectedDays": 253,
        "coveredDays": 253,
        "percent": 100.0,
        "rows": 2783,
        "feeRows": 13475,
        "productRows": 23717
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 912,
          "detail": "162 173 строк, 93 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 41,
          "detail": "6,3 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,7 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 38,
          "detail": "8,0 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 152,
          "detail": "8,4 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 613,
          "detail": "позиций 26, единиц за порогом 915"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,4 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 404 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/34621619429"
    },
    {
      "id": "34562313232",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-11T04:28:19Z",
      "finishedAt": "2026-09-11T04:57:32Z",
      "durationSec": 1753,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-10"
      },
      "coverage": {
        "expectedDays": 253,
        "coveredDays": 253,
        "percent": 100.0,
        "rows": 2783,
        "feeRows": 13412,
        "productRows": 23680
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 912,
          "detail": "161 920 строк, 93 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 42,
          "detail": "6,3 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,7 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 38,
          "detail": "8,0 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 100,
          "detail": "8,4 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 644,
          "detail": "позиций 26, единиц за порогом 933"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,4 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 402 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/34562313232"
    },
    {
      "id": "34501261430",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-10T16:18:37Z",
      "finishedAt": "2026-09-10T16:48:48Z",
      "durationSec": 1811,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-09"
      },
      "coverage": {
        "expectedDays": 252,
        "coveredDays": 252,
        "percent": 100.0,
        "rows": 2772,
        "feeRows": 13412,
        "productRows": 23680
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 971,
          "detail": "161 280 строк, 92 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 44,
          "detail": "6,3 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,7 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 38,
          "detail": "8,0 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 99,
          "detail": "8,4 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 640,
          "detail": "позиций 26, единиц за порогом 1011"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,4 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 402 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/34501261430"
    },
    {
      "id": "34437308653",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-10T04:28:24Z",
      "finishedAt": "2026-09-10T05:03:50Z",
      "durationSec": 2126,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-09"
      },
      "coverage": {
        "expectedDays": 252,
        "coveredDays": 252,
        "percent": 100.0,
        "rows": 2772,
        "feeRows": 13345,
        "productRows": 23680
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 1188,
          "detail": "161 280 строк, 92 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 43,
          "detail": "6,3 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,7 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 39,
          "detail": "8,0 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 102,
          "detail": "8,4 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 737,
          "detail": "позиций 26, единиц за порогом 1015"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,4 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 400 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/34437308653"
    },
    {
      "id": "34377279338",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-09T16:31:42Z",
      "finishedAt": "2026-09-09T16:59:58Z",
      "durationSec": 1696,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-08"
      },
      "coverage": {
        "expectedDays": 251,
        "coveredDays": 251,
        "percent": 100.0,
        "rows": 2761,
        "feeRows": 13345,
        "productRows": 23680
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 881,
          "detail": "160 640 строк, 92 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 42,
          "detail": "6,3 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,7 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 38,
          "detail": "8,0 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 109,
          "detail": "8,4 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 610,
          "detail": "позиций 25, единиц за порогом 1136"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,4 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 400 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/34377279338"
    },
    {
      "id": "34311177029",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-09T04:29:42Z",
      "finishedAt": "2026-09-09T04:56:06Z",
      "durationSec": 1584,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-08"
      },
      "coverage": {
        "expectedDays": 251,
        "coveredDays": 251,
        "percent": 100.0,
        "rows": 2761,
        "feeRows": 13291,
        "productRows": 23643
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 762,
          "detail": "160 389 строк, 92 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 22,
          "detail": "6,3 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,7 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 22,
          "detail": "8,0 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 151,
          "detail": "8,4 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 611,
          "detail": "позиций 25, единиц за порогом 1136"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,4 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 397 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/34311177029"
    },
    {
      "id": "34251747736",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-08T16:33:34Z",
      "finishedAt": "2026-09-08T16:59:28Z",
      "durationSec": 1554,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-07"
      },
      "coverage": {
        "expectedDays": 250,
        "coveredDays": 250,
        "percent": 100.0,
        "rows": 2750,
        "feeRows": 13291,
        "productRows": 23643
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 820,
          "detail": "159 750 строк, 91 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 40,
          "detail": "6,3 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,7 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 37,
          "detail": "8,0 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "failed",
          "durationSec": 32,
          "detail": "Отчёт B072PPT9V3 B0DMTJXH9W B0854MW97N B07JZCWJMW B07PPXKJPQ B0DJ1DGY6J B0F63Q4BLX B0933B1NKB B0DMTMHVK4 B0FVG9MZR8 B0DNT4FNZ9 B0933F6ZWD B08NCRRM6M B0FNX21TZF B0F79C4Y9C B0GGJ6VRCQ B0DNTPCLRN B0933DBFMS за 2026-08-30..2026-09-05 завершился со статусом FATAL"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 610,
          "detail": "позиций 25, единиц за порогом 1226"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,0 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 330 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/34251747736"
    },
    {
      "id": "34186876903",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-08T04:24:30Z",
      "finishedAt": "2026-09-08T04:52:03Z",
      "durationSec": 1653,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-07"
      },
      "coverage": {
        "expectedDays": 250,
        "coveredDays": 250,
        "percent": 100.0,
        "rows": 2750,
        "feeRows": 13228,
        "productRows": 23643
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 734,
          "detail": "159 750 строк, 91 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 42,
          "detail": "6,3 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,7 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 39,
          "detail": "8,0 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "failed",
          "durationSec": 22,
          "detail": "Отчёт B072PPT9V3 B0DMTJXH9W B0854MW97N B07JZCWJMW B07PPXKJPQ B0DJ1DGY6J B0F63Q4BLX B0933B1NKB B0DMTMHVK4 B0FVG9MZR8 B0DNT4FNZ9 B0933F6ZWD B08NCRRM6M B0FNX21TZF B0F79C4Y9C B0GGJ6VRCQ B0DNTPCLRN B0933DBFMS за 2026-08-30..2026-09-05 завершился со статусом FATAL"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 796,
          "detail": "позиций 25, единиц за порогом 1226"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,0 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 322 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/34186876903"
    },
    {
      "id": "34148749500",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-07T17:43:15Z",
      "finishedAt": "2026-09-07T18:08:58Z",
      "durationSec": 1543,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-06"
      },
      "coverage": {
        "expectedDays": 249,
        "coveredDays": 249,
        "percent": 100.0,
        "rows": 2739,
        "feeRows": 13228,
        "productRows": 23004
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 729,
          "detail": "159 111 строк, 91 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 40,
          "detail": "6,2 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,6 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 37,
          "detail": "7,9 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 109,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 610,
          "detail": "позиций 25, единиц за порогом 1293"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 383 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/34148749500"
    },
    {
      "id": "34082971419",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-07T04:24:29Z",
      "finishedAt": "2026-09-07T04:52:51Z",
      "durationSec": 1702,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-06"
      },
      "coverage": {
        "expectedDays": 249,
        "coveredDays": 249,
        "percent": 100.0,
        "rows": 2739,
        "feeRows": 13176,
        "productRows": 22896
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 852,
          "detail": "158 364 строк, 91 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 41,
          "detail": "6,1 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,6 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 38,
          "detail": "7,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 111,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 642,
          "detail": "позиций 25, единиц за порогом 1303"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 380 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/34082971419"
    },
    {
      "id": "34042143326",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-06T15:23:19Z",
      "finishedAt": "2026-09-06T16:10:15Z",
      "durationSec": 2816,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-05"
      },
      "coverage": {
        "expectedDays": 248,
        "coveredDays": 248,
        "percent": 100.0,
        "rows": 2728,
        "feeRows": 13176,
        "productRows": 22896
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 2031,
          "detail": "157 728 строк, 90 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 32,
          "detail": "6,1 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,6 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 29,
          "detail": "7,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 99,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 610,
          "detail": "позиций 25, единиц за порогом 1344"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 380 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/34042143326"
    },
    {
      "id": "34011478249",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-06T04:25:55Z",
      "finishedAt": "2026-09-06T04:54:06Z",
      "durationSec": 1691,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-05"
      },
      "coverage": {
        "expectedDays": 248,
        "coveredDays": 248,
        "percent": 100.0,
        "rows": 2728,
        "feeRows": 13126,
        "productRows": 22896
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 883,
          "detail": "157 728 строк, 90 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 21,
          "detail": "6,1 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 20,
          "detail": "7,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 141,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 610,
          "detail": "позиций 25, единиц за порогом 1367"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 379 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/34011478249"
    },
    {
      "id": "33973694987",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-05T15:04:46Z",
      "finishedAt": "2026-09-05T15:37:13Z",
      "durationSec": 1947,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-04"
      },
      "coverage": {
        "expectedDays": 247,
        "coveredDays": 247,
        "percent": 100.0,
        "rows": 2717,
        "feeRows": 13126,
        "productRows": 22896
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 1157,
          "detail": "157 092 строк, 90 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 24,
          "detail": "6,1 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 23,
          "detail": "7,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 110,
          "detail": "8,2 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 611,
          "detail": "позиций 25, единиц за порогом 1414"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 379 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/33973694987"
    },
    {
      "id": "33944088368",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-05T04:16:00Z",
      "finishedAt": "2026-09-05T04:49:19Z",
      "durationSec": 1999,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-04"
      },
      "coverage": {
        "expectedDays": 247,
        "coveredDays": 247,
        "percent": 100.0,
        "rows": 2717,
        "feeRows": 13069,
        "productRows": 22824
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 882,
          "detail": "156 598 строк, 90 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 40,
          "detail": "6,1 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 37,
          "detail": "7,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 109,
          "detail": "8,1 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 913,
          "detail": "позиций 25, единиц за порогом 1435"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 377 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/33944088368"
    },
    {
      "id": "33894110155",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-04T16:15:31Z",
      "finishedAt": "2026-09-04T16:41:10Z",
      "durationSec": 1539,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-03"
      },
      "coverage": {
        "expectedDays": 246,
        "coveredDays": 246,
        "percent": 100.0,
        "rows": 2706,
        "feeRows": 13069,
        "productRows": 22824
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 731,
          "detail": "155 964 строк, 89 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 42,
          "detail": "6,1 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 39,
          "detail": "7,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 94,
          "detail": "8,1 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 612,
          "detail": "позиций 25, единиц за порогом 1489"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 376 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/33894110155"
    },
    {
      "id": "33836438806",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-04T04:20:28Z",
      "finishedAt": "2026-09-04T04:50:13Z",
      "durationSec": 1785,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-03"
      },
      "coverage": {
        "expectedDays": 246,
        "coveredDays": 246,
        "percent": 100.0,
        "rows": 2706,
        "feeRows": 13002,
        "productRows": 22788
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 729,
          "detail": "155 718 строк, 89 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 39,
          "detail": "6,1 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 35,
          "detail": "7,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 109,
          "detail": "8,1 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 853,
          "detail": "позиций 26, единиц за порогом 1511"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,2 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 374 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/33836438806"
    },
    {
      "id": "33777953190",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-03T16:19:48Z",
      "finishedAt": "2026-09-03T16:50:49Z",
      "durationSec": 1861,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-02"
      },
      "coverage": {
        "expectedDays": 245,
        "coveredDays": 245,
        "percent": 100.0,
        "rows": 2695,
        "feeRows": 13002,
        "productRows": 22788
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 1034,
          "detail": "155 085 строк, 89 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 27,
          "detail": "6,1 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 27,
          "detail": "7,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 143,
          "detail": "8,1 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 611,
          "detail": "позиций 26, единиц за порогом 1559"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "8,1 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 374 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/33777953190"
    },
    {
      "id": "33714254963",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-03T04:13:34Z",
      "finishedAt": "2026-09-03T04:54:04Z",
      "durationSec": 2430,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-02"
      },
      "coverage": {
        "expectedDays": 245,
        "coveredDays": 245,
        "percent": 100.0,
        "rows": 2695,
        "feeRows": 12939,
        "productRows": 22752
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 1102,
          "detail": "154 840 строк, 89 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 39,
          "detail": "6,1 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 35,
          "detail": "7,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "failed",
          "durationSec": 623,
          "detail": "Отчёт B072PPT9V3 B0DMTJXH9W B0854MW97N B07JZCWJMW B07PPXKJPQ B0DJ1DGY6J B0F63Q4BLX B0933B1NKB B0DMTMHVK4 B0FVG9MZR8 B0DNT4FNZ9 B0933F6ZWD B08NCRRM6M B0FNX21TZF B0F79C4Y9C B0GGJ6VRCQ B0DNTPCLRN B0933DBFMS за 2026-08-23..2026-08-29 не собрался за отведённое время"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 613,
          "detail": "позиций 25, единиц за порогом 1574"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 303 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/33714254963"
    },
    {
      "id": "33655194985",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-02T16:29:13Z",
      "finishedAt": "2026-09-02T16:53:48Z",
      "durationSec": 1475,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-01"
      },
      "coverage": {
        "expectedDays": 244,
        "coveredDays": 244,
        "percent": 100.0,
        "rows": 2684,
        "feeRows": 12939,
        "productRows": 22752
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 761,
          "detail": "154 208 строк, 88 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 33,
          "detail": "6,1 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 30,
          "detail": "7,8 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "failed",
          "durationSec": 22,
          "detail": "Отчёт B072PPT9V3 B0DMTJXH9W B0854MW97N B07JZCWJMW B07PPXKJPQ B0DJ1DGY6J B0F63Q4BLX B0933B1NKB B0DMTMHVK4 B0FVG9MZR8 B0DNT4FNZ9 B0933F6ZWD B08NCRRM6M B0FNX21TZF B0F79C4Y9C B0GGJ6VRCQ B0DNTPCLRN B0933DBFMS за 2026-08-23..2026-08-29 завершился со статусом FATAL"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 612,
          "detail": "позиций 25, единиц за порогом 1606"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 302 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/33655194985"
    },
    {
      "id": "33590358782",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-02T04:19:22Z",
      "finishedAt": "2026-09-02T04:46:54Z",
      "durationSec": 1652,
      "period": {
        "from": "2026-01-01",
        "to": "2026-09-01"
      },
      "coverage": {
        "expectedDays": 244,
        "coveredDays": 244,
        "percent": 100.0,
        "rows": 2684,
        "feeRows": 12882,
        "productRows": 22716
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 855,
          "detail": "153 964 строк, 88 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 27,
          "detail": "6,1 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 25,
          "detail": "7,7 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "failed",
          "durationSec": 22,
          "detail": "Отчёт B072PPT9V3 B0DMTJXH9W B0854MW97N B07JZCWJMW B07PPXKJPQ B0DJ1DGY6J B0F63Q4BLX B0933B1NKB B0DMTMHVK4 B0FVG9MZR8 B0DNT4FNZ9 B0933F6ZWD B08NCRRM6M B0FNX21TZF B0F79C4Y9C B0GGJ6VRCQ B0DNTPCLRN B0933DBFMS за 2026-08-23..2026-08-29 завершился со статусом FATAL"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 701,
          "detail": "позиций 25, единиц за порогом 1606"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 298 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/33590358782"
    },
    {
      "id": "33532317087",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-01T16:31:47Z",
      "finishedAt": "2026-09-01T17:01:43Z",
      "durationSec": 1796,
      "period": {
        "from": "2026-01-01",
        "to": "2026-08-31"
      },
      "coverage": {
        "expectedDays": 243,
        "coveredDays": 243,
        "percent": 100.0,
        "rows": 2673,
        "feeRows": 12882,
        "productRows": 22716
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 1066,
          "detail": "153 333 строк, 88 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 39,
          "detail": "6,1 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 36,
          "detail": "7,7 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "failed",
          "durationSec": 22,
          "detail": "Отчёт B072PPT9V3 B0DMTJXH9W B0854MW97N B07JZCWJMW B07PPXKJPQ B0DJ1DGY6J B0F63Q4BLX B0933B1NKB B0DMTMHVK4 B0FVG9MZR8 B0DNT4FNZ9 B0933F6ZWD B08NCRRM6M B0FNX21TZF B0F79C4Y9C B0GGJ6VRCQ B0DNTPCLRN B0933DBFMS за 2026-08-23..2026-08-29 завершился со статусом FATAL"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 613,
          "detail": "позиций 25, единиц за порогом 1624"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,8 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 298 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/33532317087"
    },
    {
      "id": "33471694394",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-09-01T04:56:20Z",
      "finishedAt": "2026-09-01T05:22:29Z",
      "durationSec": 1569,
      "period": {
        "from": "2026-01-01",
        "to": "2026-08-31"
      },
      "coverage": {
        "expectedDays": 243,
        "coveredDays": 243,
        "percent": 100.0,
        "rows": 2673,
        "feeRows": 12824,
        "productRows": 22716
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 883,
          "detail": "153 333 строк, 88 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 21,
          "detail": "6,1 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,5 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 21,
          "detail": "7,7 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "failed",
          "durationSec": 22,
          "detail": "Отчёт B072PPT9V3 B0DMTJXH9W B0854MW97N B07JZCWJMW B07PPXKJPQ B0DJ1DGY6J B0F63Q4BLX B0933B1NKB B0DMTMHVK4 B0FVG9MZR8 B0DNT4FNZ9 B0933F6ZWD B08NCRRM6M B0FNX21TZF B0F79C4Y9C B0GGJ6VRCQ B0DNTPCLRN B0933DBFMS за 2026-08-23..2026-08-29 завершился со статусом FATAL"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 610,
          "detail": "позиций 25, единиц за порогом 1624"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,7 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 290 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/33471694394"
    },
    {
      "id": "32417532629",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-08-20T21:04:53Z",
      "finishedAt": "2026-08-20T22:14:23Z",
      "durationSec": 4170,
      "period": {
        "from": "2026-01-01",
        "to": "2026-08-19"
      },
      "coverage": {
        "expectedDays": 231,
        "coveredDays": 231,
        "percent": 100.0,
        "rows": 2541,
        "feeRows": 12174,
        "productRows": 21352
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 3384,
          "detail": "145 068 строк, 83 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 24,
          "detail": "5,7 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,1 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 23,
          "detail": "7,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 104,
          "detail": "7,6 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 614,
          "detail": "позиций 25, единиц за порогом 1722"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,7 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 1,
          "detail": "1 308 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/32417532629"
    },
    {
      "id": "32394875530",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-08-20T16:57:13Z",
      "finishedAt": "2026-08-20T18:32:45Z",
      "durationSec": 5732,
      "period": {
        "from": "2026-01-01",
        "to": "2026-08-19"
      },
      "coverage": {
        "expectedDays": 231,
        "coveredDays": 231,
        "percent": 100.0,
        "rows": 2541,
        "feeRows": 12174,
        "productRows": 21352
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 4905,
          "detail": "145 068 строк, 83 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 31,
          "detail": "5,7 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,1 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 28,
          "detail": "7,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 135,
          "detail": "7,6 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 614,
          "detail": "позиций 25, единиц за порогом 1722"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,7 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 308 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/32394875530"
    },
    {
      "id": "32361992922",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "failed",
      "startedAt": "2026-08-20T11:04:13Z",
      "finishedAt": "2026-08-20T12:34:48Z",
      "durationSec": 5435,
      "period": {
        "from": "2026-01-01",
        "to": "2026-08-19"
      },
      "coverage": null,
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 5418,
          "detail": ""
        },
        {
          "name": "Сборка данных дашборда",
          "status": "failed",
          "durationSec": 0,
          "detail": "Не найден ни один .jsonl в .cache\\economics. Сначала запустите Export-SpApiEconomics.ps1"
        },
        {
          "name": "База знаний в payload",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Данные маржи в payload",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Запасы в payload",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Страны доставки в payload",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Шифрование файла данных",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        }
      ],
      "error": {
        "type": "Сборка payload",
        "message": "Не найден ни один .jsonl в .cache\\economics. Сначала запустите Export-SpApiEconomics.ps1"
      },
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/32361992922"
    },
    {
      "id": "32337908095",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "failed",
      "startedAt": "2026-08-20T06:02:04Z",
      "finishedAt": "2026-08-20T06:06:55Z",
      "durationSec": 291,
      "period": {
        "from": "2026-01-01",
        "to": "2026-08-19"
      },
      "coverage": null,
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "failed",
          "durationSec": 281,
          "detail": "Response status code does not indicate success: 429 ()."
        },
        {
          "name": "Сборка данных дашборда",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "База знаний в payload",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Данные маржи в payload",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Запасы в payload",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Страны доставки в payload",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Шифрование файла данных",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        }
      ],
      "error": {
        "type": "Выгрузка Data Kiosk",
        "message": "Response status code does not indicate success: 429 ()."
      },
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/32337908095"
    },
    {
      "id": "32327501133",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "failed",
      "startedAt": "2026-08-20T03:14:14Z",
      "finishedAt": "2026-08-20T03:19:03Z",
      "durationSec": 289,
      "period": {
        "from": "2026-01-01",
        "to": "2026-08-19"
      },
      "coverage": null,
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "failed",
          "durationSec": 282,
          "detail": "Response status code does not indicate success: 429 ()."
        },
        {
          "name": "Сборка данных дашборда",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "База знаний в payload",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Данные маржи в payload",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Запасы в payload",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Страны доставки в payload",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Шифрование файла данных",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        }
      ],
      "error": {
        "type": "Выгрузка Data Kiosk",
        "message": "Response status code does not indicate success: 429 ()."
      },
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/32327501133"
    },
    {
      "id": "32301799942",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "failed",
      "startedAt": "2026-08-19T21:02:33Z",
      "finishedAt": "2026-08-19T21:07:18Z",
      "durationSec": 285,
      "period": {
        "from": "2026-01-01",
        "to": "2026-08-18"
      },
      "coverage": null,
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "failed",
          "durationSec": 280,
          "detail": "Response status code does not indicate success: 429 ()."
        },
        {
          "name": "Сборка данных дашборда",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "База знаний в payload",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Данные маржи в payload",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Запасы в payload",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Страны доставки в payload",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Шифрование файла данных",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        }
      ],
      "error": {
        "type": "Выгрузка Data Kiosk",
        "message": "Response status code does not indicate success: 429 ()."
      },
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/32301799942"
    },
    {
      "id": "32273696611",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "failed",
      "startedAt": "2026-08-19T16:03:24Z",
      "finishedAt": "2026-08-19T17:33:31Z",
      "durationSec": 5407,
      "period": {
        "from": "2026-01-01",
        "to": "2026-08-18"
      },
      "coverage": null,
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 5402,
          "detail": ""
        },
        {
          "name": "Сборка данных дашборда",
          "status": "failed",
          "durationSec": 0,
          "detail": "Не найден ни один .jsonl в .cache\\economics. Сначала запустите Export-SpApiEconomics.ps1"
        },
        {
          "name": "База знаний в payload",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Данные маржи в payload",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Запасы в payload",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Страны доставки в payload",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        },
        {
          "name": "Шифрование файла данных",
          "status": "skipped",
          "durationSec": 0,
          "detail": "Пропущен: прогон остановлен на предыдущем шаге"
        }
      ],
      "error": {
        "type": "Сборка payload",
        "message": "Не найден ни один .jsonl в .cache\\economics. Сначала запустите Export-SpApiEconomics.ps1"
      },
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/32273696611"
    },
    {
      "id": "32245489141",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-08-19T11:00:54Z",
      "finishedAt": "2026-08-19T11:25:33Z",
      "durationSec": 1479,
      "period": {
        "from": "2026-01-01",
        "to": "2026-08-18"
      },
      "coverage": {
        "expectedDays": 230,
        "coveredDays": 230,
        "percent": 100.0,
        "rows": 2530,
        "feeRows": 12125,
        "productRows": 21352
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 677,
          "detail": "144 440 строк, 83 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 39,
          "detail": "5,7 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,1 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 35,
          "detail": "7,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 96,
          "detail": "7,6 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 617,
          "detail": "позиций 23, единиц за порогом 163"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,7 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 306 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/32245489141"
    },
    {
      "id": "32221687413",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-08-19T06:01:43Z",
      "finishedAt": "2026-08-19T06:25:09Z",
      "durationSec": 1406,
      "period": {
        "from": "2026-01-01",
        "to": "2026-08-18"
      },
      "coverage": {
        "expectedDays": 230,
        "coveredDays": 230,
        "percent": 100.0,
        "rows": 2530,
        "feeRows": 12061,
        "productRows": 21318
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 616,
          "detail": "144 210 строк, 82 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 26,
          "detail": "5,7 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,1 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 25,
          "detail": "7,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "success",
          "durationSec": 104,
          "detail": "7,6 МБ"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 614,
          "detail": "позиций 23, единиц за порогом 163"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,6 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 1,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 304 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/32221687413"
    },
    {
      "id": "32211453742",
      "integration": "amazon-economics",
      "trigger": "schedule",
      "status": "success",
      "startedAt": "2026-08-19T03:14:58Z",
      "finishedAt": "2026-08-19T03:49:57Z",
      "durationSec": 2099,
      "period": {
        "from": "2026-01-01",
        "to": "2026-08-18"
      },
      "coverage": {
        "expectedDays": 230,
        "coveredDays": 230,
        "percent": 100.0,
        "rows": 2530,
        "feeRows": 12061,
        "productRows": 21318
      },
      "steps": [
        {
          "name": "Выгрузка экономики из Amazon",
          "status": "success",
          "durationSec": 737,
          "detail": "144 210 строк, 82 МБ"
        },
        {
          "name": "Сборка данных дашборда",
          "status": "success",
          "durationSec": 38,
          "detail": "5,7 МБ"
        },
        {
          "name": "База знаний в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "6,1 МБ"
        },
        {
          "name": "Данные маржи в payload",
          "status": "success",
          "durationSec": 36,
          "detail": "7,3 МБ"
        },
        {
          "name": "Поисковые запросы в payload",
          "status": "failed",
          "durationSec": 653,
          "detail": "Отчёт B072PPT9V3 B0DMTJXH9W B0854MW97N B07JZCWJMW B07PPXKJPQ B0DJ1DGY6J B0F63Q4BLX B0933B1NKB B0DMTMHVK4 B0FVG9MZR8 B0DNT4FNZ9 B0933F6ZWD B08NCRRM6M B0FNX21TZF B0F79C4Y9C B0GGJ6VRCQ B0DNTPCLRN B0933DBFMS за 2026-08-02..2026-08-08 не собрался за отведённое время"
        },
        {
          "name": "Данные по запасам FBA",
          "status": "success",
          "durationSec": 616,
          "detail": "позиций 23, единиц за порогом 163"
        },
        {
          "name": "Запасы в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "7,3 МБ"
        },
        {
          "name": "Страны доставки в payload",
          "status": "success",
          "durationSec": 0,
          "detail": "2026-01-01..2026-07-01, стран 6, 6 076 шт"
        },
        {
          "name": "Шифрование файла данных",
          "status": "success",
          "durationSec": 2,
          "detail": "1 242 КБ"
        }
      ],
      "error": null,
      "runUrl": "https://github.com/HoffenbachHafurov/amazon-sp-api-integration/actions/runs/32211453742"
    }
  ]
};

// https://docs.google.com/spreadsheets/d/e/2PACX-1vRRb7L1fwRlDB1IrvZnxgcctGJt4x0E-5Byxa6yng9DKTD_u6unpYz-8UL_7t9kqI1X8fIu5hr-3REK/pubhtml

const SHEET_ID = '1nMff4yXzm5JvU_zEuEmOWUMsgy5Sc7RhI6Q79LjZ3E4';
const SHEET_NAME = 'Sheet1';

const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?sheet=${SHEET_NAME}&tqx=out:json`;

fetch(url)
  .then(res => res.text())
  .then(text => {
    const json = JSON.parse(text.substring(47, text.length - 2));
    const rows = json.table.rows;

    const content = {};
    rows.forEach(row => {
      const key = row.c[0]?.v;
      const value = row.c[1]?.v;
      if (key) content[key] = value;
    });

    console.log(content);
  });

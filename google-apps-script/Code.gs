/**
 * Yatruno School Registration -> Google Sheets
 * Create this script from Extensions > Apps Script inside your destination Google Sheet.
 */
const SHEET_NAME = 'School Registrations';
const HEADERS = [
  'Submitted At',
  'School Name',
  'Board',
  'Board (Other)',
  'State',
  'City',
  'Official School Email',
  'School Contact Number',
  'Principal / Coordinator Name',
  'Coordinator Mobile Number',
  'Coordinator Designation',
  'Designation (Other)',
  'Authorised Submitter',
  'Status'
];

function doPost(e) {
  try {
    const data = (e && e.parameter) || {};

    // Basic honeypot spam check. Bots that fill this field are discarded.
    if (clean_(data.website, 200)) {
      return response_('success');
    }

    const record = {
      schoolName: clean_(data.schoolName, 160),
      board: clean_(data.board, 60),
      boardOther: clean_(data.boardOther, 100),
      state: clean_(data.state, 80),
      city: clean_(data.city, 100),
      schoolEmail: clean_(data.schoolEmail, 160).toLowerCase(),
      schoolContactNumber: clean_(data.schoolContactNumber, 25),
      coordinatorName: clean_(data.coordinatorName, 120),
      coordinatorMobile: clean_(data.coordinatorMobile, 15),
      designation: clean_(data.designation, 80),
      designationOther: clean_(data.designationOther, 100),
      authorised: clean_(data.authorised, 10)
    };

    const required = [
      record.schoolName,
      record.board,
      record.state,
      record.city,
      record.schoolEmail,
      record.schoolContactNumber,
      record.coordinatorName,
      record.coordinatorMobile,
      record.designation,
      record.authorised
    ];
    if (required.some(function (value) { return !value; })) {
      throw new Error('Missing required fields.');
    }

    const allowedBoards = ['CBSE', 'State Board', 'IB', 'Cambridge', 'Other'];
    if (allowedBoards.indexOf(record.board) === -1) {
      throw new Error('Invalid school board.');
    }
    if (record.board === 'Other' && !record.boardOther) {
      throw new Error('Please specify the school board.');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(record.schoolEmail)) {
      throw new Error('Invalid school email.');
    }
    if (!/^[6-9][0-9]{9}$/.test(record.coordinatorMobile)) {
      throw new Error('Invalid coordinator mobile number.');
    }
    if (!/^[0-9+() -]{7,18}$/.test(record.schoolContactNumber)) {
      throw new Error('Invalid school contact number.');
    }
    if (record.authorised !== 'Yes') {
      throw new Error('Authorisation is required.');
    }

    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    if (!spreadsheet) {
      throw new Error('No active spreadsheet. Create this script from the target Google Sheet.');
    }

    let sheet = spreadsheet.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = spreadsheet.insertSheet(SHEET_NAME);
    }
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
    }

    sheet.appendRow([
      new Date(),
      sheetSafe_(record.schoolName),
      sheetSafe_(record.board),
      sheetSafe_(record.boardOther),
      sheetSafe_(record.state),
      sheetSafe_(record.city),
      sheetSafe_(record.schoolEmail),
      sheetSafe_(record.schoolContactNumber),
      sheetSafe_(record.coordinatorName),
      sheetSafe_(record.coordinatorMobile),
      sheetSafe_(record.designation),
      sheetSafe_(record.designationOther),
      sheetSafe_(record.authorised),
      'New'
    ]);

    return response_('success');
  } catch (error) {
    console.error(error);
    return response_('error');
  }
}

function clean_(value, maxLength) {
  return String(value || '').trim().replace(/[\u0000-\u001F\u007F]/g, '').slice(0, maxLength);
}

// Prevent user-supplied values from being interpreted as spreadsheet formulas.
function sheetSafe_(value) {
  const text = String(value || '');
  return /^[=+@\-]/.test(text) ? "'" + text : text;
}

function response_(status) {
  const message = JSON.stringify({
    type: 'yatruno-school-registration',
    status: status
  });
  const html = '<!doctype html><html><head><meta charset="utf-8"></head><body>' +
    '<script>window.parent.postMessage(' + message + ', "*");</script>' +
    '</body></html>';

  return HtmlService.createHtmlOutput(html)
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

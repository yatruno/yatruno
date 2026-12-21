
const SHEET_NAME = 'School Registrations';

function doPost(e) {
  let result = {
    type: 'yatruno-school-registration',
    status: 'error',
    message: 'Registration failed. Please try again.'
  };

  try {
    const data = e.parameter || {};

    // Basic spam protection
    if (data.website) {
      throw new Error('Invalid submission');
    }

    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();

    let sheet = spreadsheet.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = spreadsheet.insertSheet(SHEET_NAME);
    }

    // Add headers only when the sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Timestamp',
        'School Name',
        'Board',
        'Other Board',
        'State',
        'City',
        'Official Email',
        'School Contact',
        'Coordinator Name',
        'Coordinator Mobile',
        'Designation',
        'Other Designation',
        'Authorised'
      ]);
    }

    // Match the exact name attributes in SchoolRegistration.jsx
    sheet.appendRow([
      new Date(),
      data.schoolName || '',
      data.board || '',
      data.boardOther || '',
      data.state || '',
      data.city || '',
      data.schoolEmail || '',
      data.schoolContactNumber || '',
      data.coordinatorName || '',
      data.coordinatorMobile || '',
      data.designation || '',
      data.designationOther || '',
      data.authorised || ''
    ]);

    result.status = 'success';
    result.message = 'School registration saved successfully';

  } catch (error) {
    result.status = 'error';
    result.message = error.message;

    console.error(error);
  }

  // Send the exact response expected by React
  return HtmlService.createHtmlOutput(`
    <!DOCTYPE html>
    <html>
      <body>
        <script>
          window.parent.postMessage(
            ${JSON.stringify(result)},
            '*'
          );
        </script>
      </body>
    </html>
  `).setXFrameOptionsMode(
    HtmlService.XFrameOptionsMode.ALLOWALL
  );
}

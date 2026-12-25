/* The web app address of the script in the Google Sheet (see google-sheet/Code.gs).
   It is public by design: it can only read wishes, add one, and delete one with its secret key.
   While it is empty, the form says wishes are not open yet. */
window.SITE = {
  sheetUrl: 'https://script.google.com/macros/s/AKfycbwgEZgmmO6ErcFo5NpV_90EIWdjSqq3_Qw0zzHJFgnuNXtaMeeWCaigUxaBPiwPeTsEHQ/exec',
  /* What people read when they find the golden bauble. Change the words between the quotes. */
  goldenMessage: 'You found it! Whatever this year has held, you are loved and you belong here. Merry Christmas from all of us at Rebels.',
};

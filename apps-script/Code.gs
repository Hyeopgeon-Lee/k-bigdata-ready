// READY production data migrated to the authenticated student portal on 2026-11-28.
const PORTAL_MIGRATED = true;
const PORTAL_READY_URL = 'https://portal.k-bigdata.kr/ready.html';
function doGet(e){return respond_({success:true,data:{service:'READY API',status:'migrated',url:PORTAL_READY_URL}})}
function doPost(e){return respond_({success:false,error:{code:'MIGRATED',message:'취업 준비 점검은 통합 포털에서 이용하세요.',url:PORTAL_READY_URL}})}
function respond_(body){return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON)}
function validateConfiguration(){const required=['SPREADSHEET_ID','GITHUB_TOKEN','ADMIN_PIN_HASH','PIN_SALT','REPORT_EMAIL','APP_URL'];const missing=required.filter(k=>!props().getProperty(k));return{valid:!missing.length,missing:missing,timezone:Session.getScriptTimeZone(),warnings:Session.getScriptTimeZone()===READY.TZ?[]:['프로젝트 시간대를 Asia/Seoul로 설정하세요.']}}
function bootstrapSpreadsheet(){if(props().getProperty('SPREADSHEET_ID'))return initializeSpreadsheet();const ss=SpreadsheetApp.create('READY 데이터베이스');props().setProperty('SPREADSHEET_ID',ss.getId());initializeSpreadsheet();return{spreadsheetId:ss.getId(),url:ss.getUrl(),sheets:Object.keys(READY.SHEETS)}}
function migrateReadyDashboard(){return initializeSpreadsheet()}
function migrateNotionCheck(){initializeSpreadsheet();const result=active('STUDENTS').map(s=>updateNotionCheck(s));return{students:result.length,notion:result}}

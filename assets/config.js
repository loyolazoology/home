/* Change links and sheet addresses here. */
const LINKS = {
  "about": "https://loyolazoology.wixsite.com/az-bt/about-department",
  "studentTT": "https://loyolazoology.vercel.app/student-timetable/",
  "staffTT": "https://loyolazoology.vercel.app/staff-timetable/",
  "examTT": "https://loyolazoology.vercel.app/exam-timetable/",
  "members": "https://loyolazoology.wixsite.com/az-bt/zalc-members",
  "resources": "https://loyolazoology.wixsite.com/az-bt/resources",
  "announcements": "https://loyolazoology.wixsite.com/az-bt/announcement-portal",
  "achievements": "https://loyolazoology.wixsite.com/az-bt/achievements-portal",
  "events": "https://loyolazoology.wixsite.com/az-bt/events",
  "spotlight": "https://loyolazoology.wixsite.com/az-bt/student-spotlight",
  "alumni": "https://loyolazoology.wixsite.com/az-bt/alumni"
};
const CSV = {
  "banner": "https://docs.google.com/spreadsheets/d/e/2PACX-1vRd4R0hagO_0a5YVu8g7-NiyRSpx4Eyut9TZ9jrEmZJImKE7-IjH1CN945zYLDkKqovrjx7ivNIxRfZ/pub?gid=0&single=true&output=csv",
  "videos": "https://docs.google.com/spreadsheets/d/e/2PACX-1vT-7bhNpdoIsQm0puBcni24CQ3kycaqNBJg4OEn9Bjmiryjsn40i_rhVMhxgy7R_dRFkgkriRW97i_i/pub?gid=0&single=true&output=csv",
  "announcements": "https://docs.google.com/spreadsheets/d/e/2PACX-1vT3BhuYxngzXTFssQ6lteUEYUpdfbdGs1bhLkEX3_SAqHpC3wKOQfbmb47tEoTBVdC9EXa8t2kl01qM/pub?gid=0&single=true&output=csv",
  "achievements": "https://docs.google.com/spreadsheets/d/e/2PACX-1vQhak6CKqjDSP4kcJGoLGQsFwhpa6nxR0DKMzxSbTlbbfZknIkMtp6uUfuLoWHpcU6Xr5AtODMlf4JV/pub?gid=0&single=true&output=csv",
  "events": "https://docs.google.com/spreadsheets/d/e/2PACX-1vR2sifWviROUpjQfbjn_ZI04ZQANvYwcPSBSJTuYFSSzdtUL20La-d5UvJV85CE-_0PXdqKCGFxF0Yv/pub?gid=0&single=true&output=csv",
  "spotlight": "https://docs.google.com/spreadsheets/d/e/2PACX-1vT43pqyX0cBpyQl27_XxHXsN--IQ5iwoDLR7sobc2nWGuUwdS_HHVRjlA0xh2YTUP4F8GIk8QGGyEzX/pub?output=csv",
  "alumni": "https://docs.google.com/spreadsheets/d/e/2PACX-1vSq5wL3ee_xQvTjZlo0pERVEZfOMprKaOE9rxEKM0GdWAeuQ3tNCoqHC4EkglYqeV9thXlTwx_lsnGJ/pub?gid=0&single=true&output=csv",
  "gallery": "https://docs.google.com/spreadsheets/d/e/2PACX-1vTO6d_PwCcPO0y-zUWyyu08wowivwNVjzvI0vt4pqwqfdgKu3izBfjjIxdwK4NRsse1-TC9jaGY2D7c/pub?gid=0&single=true&output=csv",
  "calendar": "https://docs.google.com/spreadsheets/d/e/2PACX-1vSBA1zJDyWulg0WVRTPqwcY7DrxWoQ39MrNsEzOqm1e2T3k6y8MWlhagwVS_81bX__GhXHXkf06MQPI/pub?gid=1169802535&single=true&output=csv",
  "strength": "https://docs.google.com/spreadsheets/d/e/2PACX-1vTb9NDvzv-CIVupIU-T4hxFOVCRW1e0NVI6fMaRXre2noPZWtgfSTwkraDXkE8chrrh-wGAOl26TJZe/pub?gid=0&single=true&output=csv",
  "resources": "https://docs.google.com/spreadsheets/d/e/2PACX-1vTMKUBCvnZTKTi549o0fcPzbVBSE3oDLEyaIgf7e6U9D1YKB_kWo8D5o-i1Ea2pfBhZC2zj11iebvpZ/pub?gid=0&single=true&output=csv",
  "resourceYears": "https://docs.google.com/spreadsheets/d/e/2PACX-1vTMKUBCvnZTKTi549o0fcPzbVBSE3oDLEyaIgf7e6U9D1YKB_kWo8D5o-i1Ea2pfBhZC2zj11iebvpZ/pub?gid=257728120&single=true&output=csv",
  "zalcMembers": "https://docs.google.com/spreadsheets/d/e/2PACX-1vTwAvYB7vN6-3QMgpP8ZLBBcfTz1s_Nq3F4BCifEPpIuZTaWy5pvb33N7RMCPyWGW_rJDv6xsPC2p4d/pub?gid=0&single=true&output=csv",
  "zalcInfo": "https://docs.google.com/spreadsheets/d/e/2PACX-1vTwAvYB7vN6-3QMgpP8ZLBBcfTz1s_Nq3F4BCifEPpIuZTaWy5pvb33N7RMCPyWGW_rJDv6xsPC2p4d/pub?gid=542552535&single=true&output=csv",
  "exams": [
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vRmRxH3Aq-pt73-CbIjy7Z6SGDQjii93DaptenMWelDoqqXF9xjqVi97K4M5ULHIE2k9uYWA4xotPzz/pub?gid=15408967&single=true&output=csv",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vRmRxH3Aq-pt73-CbIjy7Z6SGDQjii93DaptenMWelDoqqXF9xjqVi97K4M5ULHIE2k9uYWA4xotPzz/pub?gid=489603286&single=true&output=csv",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vRmRxH3Aq-pt73-CbIjy7Z6SGDQjii93DaptenMWelDoqqXF9xjqVi97K4M5ULHIE2k9uYWA4xotPzz/pub?gid=942019491&single=true&output=csv",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vRmRxH3Aq-pt73-CbIjy7Z6SGDQjii93DaptenMWelDoqqXF9xjqVi97K4M5ULHIE2k9uYWA4xotPzz/pub?gid=1057150601&single=true&output=csv"
  ]
};
const VISITOR_URL = "https://script.google.com/macros/s/AKfycbz69S3MGDIYNPr8MLjQGQX841h4kpSNLFv_5WCvNPb7GOcMa_gZm_kVQxgcAd1uweuMpA/exec";

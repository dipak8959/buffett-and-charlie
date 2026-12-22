/**
 * The Buffett & Munger Archive — Primary Documents Expansion (v33)
 *
 * Adds 116 previously missing primary Warren Buffett documents:
 * - 62 full PDFs hosted directly inside this repository (docs/buffett/*)
 *   covering mid-year/Oct/Nov/1969 Buffett Partnership letters, 16 university Q&A
 *   transcripts & Senate testimony, Berkshire special memos & philanthropic pledges,
 *   SEC/Fortune/WashPost essays, and CNBC/NBC/PBS transcripts.
 * - 54 verified HTTP-200 official primary-source transcripts & essays.
 */

(function () {
  const ADDITIONS = [
  {
    "id": "sc-interviews-2006-charlie-rose-interview",
    "title": "Warren Buffett: Charlie Rose interview (10 Jul 2006)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2006,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "10 Jul 2006 · Charlie Rose (part 1 of 3).",
    "sourceName": "Charlie Rose Official Archive",
    "sourceUrl": "https://charlierose.com/videos/12653",
    "featured": false
  },
  {
    "id": "sc-interviews-2008-squawk-box-three-hour-interview-with",
    "title": "Warren Buffett: Squawk Box three-hour interview with Becky Quick (3 Mar 2008)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2008,
    "topics": [
      "Market Psychology"
    ],
    "summary": "3 Mar 2008 · CNBC, transcript in parts.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2008/03/03/warren-buffett-answers-your-emails-on-squawk-box-transcript-part-1.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2008-interview-on-the-mars-wrigley-deal",
    "title": "Warren Buffett: Interview on the Mars-Wrigley deal (28 Apr 2008)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2008,
    "topics": [
      "Market Psychology",
      "Capital Allocation"
    ],
    "summary": "28 Apr 2008 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2008/04/28/warren-buffett-finances-marswrigley-deal-the-complete-cnbc-interview.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2008-squawk-box-post-meeting-interview",
    "title": "Warren Buffett: Squawk Box post-meeting interview (5 May 2008)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2008,
    "topics": [
      "Market Psychology"
    ],
    "summary": "5 May 2008 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/id/24469771",
    "featured": false
  },
  {
    "id": "sc-interviews-2008-squawk-box-three-hour-interview-with-2",
    "title": "Warren Buffett: Squawk Box three-hour interview with Becky Quick (22 Aug 2008)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2008,
    "topics": [
      "Market Psychology"
    ],
    "summary": "22 Aug 2008 · CNBC, transcript in parts.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2008/08/22/transcriptvideo-part-one-three-hours-with-warren-buffett-live-from-omaha.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2008-squawk-box-interview-on-goldman-sach",
    "title": "Warren Buffett: Squawk Box interview on Goldman Sachs and the financial crisis (24 Sep 2008)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2008,
    "topics": [
      "Market Psychology",
      "Compounding"
    ],
    "summary": "24 Sep 2008 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2008/09/25/cnbc-transcript-cnbcs-becky-quick-joe-kernen-carl-quintanilla-interview-billionaire-investor-warren-buffett-today-on-squawk-box.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2008-charlie-rose-interview-on-the-financ",
    "title": "Warren Buffett: Charlie Rose interview on the financial crisis (1 Oct 2008)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2008,
    "topics": [
      "Market Psychology"
    ],
    "summary": "1 Oct 2008 · PBS Charlie Rose, transcript on CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2008/10/01/warren-buffett-i-havent-seen-as-much-economic-fear-in-my-adult-lifetime-charlie-rose-interview.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2008-conversation-with-chris-matthews-and",
    "title": "Warren Buffett: Conversation with Chris Matthews and Arnold Schwarzenegger (22 Oct 2008)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2008,
    "topics": [
      "Market Psychology"
    ],
    "summary": "22 Oct 2008 · Recorded event · Transcript as posted by Redfield, Blonsky & Starinsky (rbcpa.com).",
    "sourceName": "Archive PDF (114 KB) · Full Transcript",
    "sourceUrl": "docs/buffett/interviews/2008-22-oct-2008-conversation-with-chris-matthews-and-arnold-schwarzeneg.pdf",
    "featured": false,
    "localPdf": true
  },
  {
    "id": "sc-interviews-2009-nbc-dateline-interview-with-tom-brok",
    "title": "Warren Buffett: NBC Dateline interview with Tom Brokaw (18 Jan 2009)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2009,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "18 Jan 2009 · NBC News Dateline · Transcript as posted by Redfield, Blonsky & Starinsky (rbcpa.com).",
    "sourceName": "Archive PDF (176 KB) · Full Transcript",
    "sourceUrl": "docs/buffett/interviews/2009-18-jan-2009-nbc-dateline-interview-with-tom-brokaw.pdf",
    "featured": false,
    "localPdf": true
  },
  {
    "id": "sc-interviews-2009-pbs-nightly-business-report-intervie",
    "title": "Warren Buffett: PBS Nightly Business Report interview (22 Jan 2009)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2009,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "22 Jan 2009 · PBS · Transcript as posted by Redfield, Blonsky & Starinsky (rbcpa.com).",
    "sourceName": "Archive PDF (79 KB) · Full Transcript",
    "sourceUrl": "docs/buffett/interviews/2009-22-jan-2009-pbs-nightly-business-report-interview.pdf",
    "featured": false,
    "localPdf": true
  },
  {
    "id": "sc-interviews-2009-squawk-box-three-hour-interview-with",
    "title": "Warren Buffett: Squawk Box three-hour interview with Becky Quick (9 Mar 2009)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2009,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "9 Mar 2009 · CNBC, transcript in parts.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/id/29595047",
    "featured": false
  },
  {
    "id": "sc-interviews-2009-post-annual-meeting-interview-with-b",
    "title": "Warren Buffett: Post-annual meeting interview with Becky Quick (4 May 2009)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2009,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "4 May 2009 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2009/05/04/warren-buffett-live-on-cnbcs-squawk-box-complete-transcript-and-video.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2009-interview-with-becky-quick",
    "title": "Warren Buffett: Interview with Becky Quick (24 Jun 2009)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2009,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "24 Jun 2009 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2009/06/24/transcript-warren-buffetts-live-lunch-interview-on-cnbc.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2009-interview-with-julia-boorstin-at-sun",
    "title": "Warren Buffett: Interview with Julia Boorstin at Sun Valley (9 Jul 2009)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2009,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "9 Jul 2009 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2009/07/09/warren-buffetts-complete-sun-valley-cnbc-interview-transcript-and-video.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2009-squawk-box-interview",
    "title": "Warren Buffett: Squawk Box interview (24 Jul 2009)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2009,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "24 Jul 2009 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/id/32123530",
    "featured": false
  },
  {
    "id": "sc-interviews-2009-interview-on-financial-crisis-annive",
    "title": "Warren Buffett: Interview on financial crisis anniversary (15 Sep 2009)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2009,
    "topics": [
      "Market Psychology"
    ],
    "summary": "15 Sep 2009 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/id/32873440",
    "featured": false
  },
  {
    "id": "sc-interviews-2009-interview-on-what-s-next-in-the-paym",
    "title": "Warren Buffett: Interview on what's next in the payments industry (10 Oct 2009)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2009,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "10 Oct 2009 · PYMNTS.com · Transcript as posted by Redfield, Blonsky & Starinsky (rbcpa.com).",
    "sourceName": "Archive PDF (75 KB) · Full Transcript",
    "sourceUrl": "docs/buffett/interviews/2009-10-oct-2009-interview-on-what-s-next-in-the-payments-industry.pdf",
    "featured": false,
    "localPdf": true
  },
  {
    "id": "sc-interviews-2009-interview-on-acquisition-of-burlingt",
    "title": "Warren Buffett: Interview on acquisition of Burlington Northern Santa Fe (3 Nov 2009)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2009,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "3 Nov 2009 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/id/33603477",
    "featured": false
  },
  {
    "id": "sc-interviews-2009-town-hall-keeping-america-great-with",
    "title": "Warren Buffett: Town hall ‘Keeping America Great’, with Bill Gates (12 Nov 2009)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2009,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "12 Nov 2009 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2009/11/13/cnbc-transcript-warren-buffett-bill-gates-keeping-america-great.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2009-charlie-rose-interview",
    "title": "Warren Buffett: Charlie Rose interview (13 Nov 2009)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2009,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "13 Nov 2009 · Charlie Rose.",
    "sourceName": "Charlie Rose Official Archive",
    "sourceUrl": "https://charlierose.com/videos/22046",
    "featured": false
  },
  {
    "id": "sc-interviews-2010-interview-on-the-kraft-cadbury-deal",
    "title": "Warren Buffett: Interview on the Kraft-Cadbury deal (20 Jan 2010)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2010,
    "topics": [
      "Capital Allocation"
    ],
    "summary": "20 Jan 2010 · CNBC, transcript in parts.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/id/34953353",
    "featured": false
  },
  {
    "id": "sc-interviews-2010-conversation-with-hank-paulson-on-th",
    "title": "Warren Buffett: Conversation with Hank Paulson on the 2008 crisis (9 Feb 2010)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2010,
    "topics": [
      "Market Psychology"
    ],
    "summary": "9 Feb 2010 · CNBC (video).",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2010/02/09/video-warren-buffett-and-hank-paulsons-credit-crunch-conversation-in-omaha.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2010-squawk-box-three-hour-interview-with",
    "title": "Warren Buffett: Squawk Box three-hour interview with Becky Quick (1 Mar 2010)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2010,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "1 Mar 2010 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2010/03/02/ask-warren-buffett-2010-download-the-complete-cnbc-transcript.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2010-post-meeting-interview-on-goldman-sa",
    "title": "Warren Buffett: Post-meeting interview on Goldman Sachs and U.S. economic rebound (3 May 2010)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2010,
    "topics": [
      "Market Psychology",
      "Compounding"
    ],
    "summary": "3 May 2010 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2010/05/03/cnbc-transcript-video-warren-buffett-on-goldman-sachs-and-us-economic-rebound.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2010-squawk-box-interview-with-becky-quic",
    "title": "Warren Buffett: Squawk Box interview with Becky Quick (23 Sep 2010)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2010,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "23 Sep 2010 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2010/09/23/cnbc-transcript-cnbc-exclusive-cnbcs-becky-quick-speaks-with-warren-buffett-chairman-ceo-of-berkshire-hathaway-today-on-squawk-box.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2011-squawk-box-interview-with-becky-quic",
    "title": "Warren Buffett: Squawk Box interview with Becky Quick (2 Mar 2011)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2011,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "2 Mar 2011 · CNBC, transcript in parts.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/id/41865528",
    "featured": false
  },
  {
    "id": "sc-interviews-2011-interview-at-sun-valley",
    "title": "Warren Buffett: Interview at Sun Valley (7 Jul 2011)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2011,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "7 Jul 2011 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2011/07/07/cnbc-transcript-warren-buffett-on-russian-roulette-tax-breaks-for-corporate-jets-and-americas-bright-future.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2011-squawk-box-three-hour-interview-with",
    "title": "Warren Buffett: Squawk Box three-hour interview with Becky Quick (14 Nov 2011)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2011,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "14 Nov 2011 · CNBC, transcript in parts.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/id/45287500",
    "featured": false
  },
  {
    "id": "sc-interviews-2012-squawk-box-three-hour-interview-with",
    "title": "Warren Buffett: Squawk Box three-hour interview with Becky Quick (27 Feb 2012)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2012,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "27 Feb 2012 · CNBC, transcript in parts.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2012/02/27/cnbc-transcript-part-1-warren-buffett-on-buying-houses-and-the-next-berkshire-ceo.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2012-squawk-box-three-hour-interview-with-2",
    "title": "Warren Buffett: Squawk Box three-hour interview with Becky Quick (7 May 2012)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2012,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "7 May 2012 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/id/47322740",
    "featured": false
  },
  {
    "id": "sc-interviews-2012-squawk-box-interview-with-becky-quic",
    "title": "Warren Buffett: Squawk Box interview with Becky Quick (24 Oct 2012)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2012,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "24 Oct 2012 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2012/10/24/cnbc-transcript-warren-buffett-on-slowing-global-economy-and-salivating-for-deals.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2012-squawk-box-interview-with-carol-loom",
    "title": "Warren Buffett: Squawk Box interview with Carol Loomis (28 Nov 2012)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2012,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "28 Nov 2012 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2012/11/28/cnbc-transcript-warren-buffett-on-fiscal-cliff-and-taxing-the-rich.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2013-squawk-box-three-hour-ask-warren-int",
    "title": "Warren Buffett: Squawk Box three-hour ‘Ask Warren’ interview (4 Mar 2013)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2013,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "4 Mar 2013 · CNBC.",
    "sourceName": "Archive PDF (894 KB) · Full Transcript",
    "sourceUrl": "docs/buffett/interviews/2013-4-mar-2013-squawk-box-three-hour-ask-warren-interview.pdf",
    "featured": false,
    "localPdf": true
  },
  {
    "id": "sc-interviews-2013-squawk-box-interview-with-bill-gates",
    "title": "Warren Buffett: Squawk Box interview with Bill Gates (6 May 2013)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2013,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "6 May 2013 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2013/05/08/cnbc-transcript-warren-buffett-and-bill-gates-on-squawk-box.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2014-squawk-box-three-hour-ask-warren-int",
    "title": "Warren Buffett: Squawk Box three-hour ‘Ask Warren’ interview (3 Mar 2014)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2014,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "3 Mar 2014 · CNBC.",
    "sourceName": "Archive PDF (796 KB) · Full Transcript",
    "sourceUrl": "docs/buffett/interviews/2014-3-mar-2014-squawk-box-three-hour-ask-warren-interview.pdf",
    "featured": false,
    "localPdf": true
  },
  {
    "id": "sc-interviews-2014-squawk-box-interview-with-charlie-mu",
    "title": "Warren Buffett: Squawk Box interview with Charlie Munger and Bill Gates (5 May 2014)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2014,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "5 May 2014 · CNBC.",
    "sourceName": "Archive PDF (486 KB) · Full Transcript",
    "sourceUrl": "docs/buffett/interviews/2014-5-may-2014-squawk-box-interview-with-charlie-munger-and-bill-gates.pdf",
    "featured": false,
    "localPdf": true
  },
  {
    "id": "sc-interviews-2014-on-the-money-interview-with-becky-qu",
    "title": "Warren Buffett: On the Money interview with Becky Quick (5 Oct 2014)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2014,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "5 Oct 2014 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2014/10/03/cnbc-transcript-legendary-investor-warren-buffett-speaks-with-cnbcs-becky-quick-on-the-nationally-syndicated-on-the-money-sunday-october-5th.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2015-squawk-box-interview-on-50-years-of-",
    "title": "Warren Buffett: Squawk Box interview on 50 years of Berkshire (excerpts) (2 Mar 2015)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2015,
    "topics": [
      "Compounding"
    ],
    "summary": "2 Mar 2015 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2015/03/02/cnbc-excerpts-billionaire-investor-warren-buffett-on-cnbcs-squawk-box-today.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2015-squawk-box-interview-on-kraft-heinz-",
    "title": "Warren Buffett: Squawk Box interview on Kraft-Heinz merger (25 Mar 2015)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2015,
    "topics": [
      "Capital Allocation"
    ],
    "summary": "25 Mar 2015 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2015/03/25/cnbc-transcript-billionaire-investor-warren-buffett-on-cnbcs-squawk-box-today.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2015-squawk-box-interview-on-precision-ca",
    "title": "Warren Buffett: Squawk Box interview on Precision Castparts acquisition (10 Aug 2015)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2015,
    "topics": [
      "Capital Allocation"
    ],
    "summary": "10 Aug 2015 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2015/08/10/cnbc-transcript-berkshire-hathaway-ceo-warren-buffett-on-cnbcs-squawk-box-today.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2015-squawk-alley-interview-with-becky-qu",
    "title": "Warren Buffett: Squawk Alley interview with Becky Quick (8 Sep 2015)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2015,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "8 Sep 2015 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2015/09/08/cnbc-transcript-cnbc-s-becky-quick-speaks-with-billionaire-investor-warren-buffett-on-cnbcs-squawk-alley-today.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2016-squawk-box-three-hour-interview-with",
    "title": "Warren Buffett: Squawk Box three-hour interview with Becky Quick (29 Feb 2016)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2016,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "29 Feb 2016 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2016/02/29/cnbc-transcript-of-warren-buffett-on-squawk-box.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2017-squawk-box-three-hour-interview-with",
    "title": "Warren Buffett: Squawk Box three-hour interview with Becky Quick (27 Feb 2017)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2017,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "27 Feb 2017 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2017/02/27/billionaire-investor-warren-buffett-speaks-with-cnbcs-becky-quick-on-squawk-box.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2017-squawk-box-post-meeting-interview-wi",
    "title": "Warren Buffett: Squawk Box post-meeting interview with Becky Quick (8 May 2017)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2017,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "8 May 2017 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2017/05/09/full-transcript-billionaire-investor-warren-buffett-speaks-with-cnbc-percent-u2019s-becky-quick-on-percent-u201csquawk-box-percent-u201d.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2017-squawk-box-interview-with-becky-quic",
    "title": "Warren Buffett: Squawk Box interview with Becky Quick (3 Oct 2017)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2017,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "3 Oct 2017 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2017/10/03/cnbc-transcript-chairman-ceo-of-berkshire-hathaway-warren-buffett-speaks-with-cnbcs-becky-quick-on-squawk-box-today.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2018-squawk-box-interview-on-appointing-g",
    "title": "Warren Buffett: Squawk Box interview on appointing Greg Abel and Ajit Jain vice chairmen (10 Jan 2018)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2018,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "10 Jan 2018 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2018/01/10/full-transcript-billionaire-investor-warren-buffett-speaks-with-cnbcs-becky-quick-on-squawk-box-today.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2018-squawk-box-three-hour-interview-with",
    "title": "Warren Buffett: Squawk Box three-hour interview with Becky Quick (26 Feb 2018)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2018,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "26 Feb 2018 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2018/02/26/full-transcript-billionaire-investor-warren-buffett-speaks-with-cnbcs-becky-quick-on-squawk-box-today.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2018-squawk-box-interview-with-bill-gates",
    "title": "Warren Buffett: Squawk Box interview with Bill Gates and Charlie Munger (7 May 2018)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2018,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "7 May 2018 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2018/05/07/full-transcript-billionaire-investor-warren-buffett-speaks-with-cnbcs-becky-quick-on-squawk-box-today.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2019-squawk-box-three-hour-interview-with",
    "title": "Warren Buffett: Squawk Box three-hour interview with Becky Quick (25 Feb 2019)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2019,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "25 Feb 2019 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2019/02/25/full-transcript-billionaire-investor-warren-buffett-speaks-with-cnbcs-becky-quick-on-squawk-box-today.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2019-squawk-box-interview-with-bill-gates",
    "title": "Warren Buffett: Squawk Box interview with Bill Gates and Charlie Munger (6 May 2019)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2019,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "6 May 2019 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2019/05/06/full-transcript-billionaire-investor-warren-buffett-speaks-with-cnbcs-becky-quick-on-squawk-box-today.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2020-squawk-box-three-hour-interview-with",
    "title": "Warren Buffett: Squawk Box three-hour interview with Becky Quick (24 Feb 2020)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2020,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "24 Feb 2020 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2020/02/24/full-transcript-billionaire-investor-warren-buffett-speaks-with-cnbcs-becky-quick-on-squawk-box-today.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2020-squawk-box-interview-with-david-solo",
    "title": "Warren Buffett: Squawk Box interview with David Solomon (15 Dec 2020)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2020,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "15 Dec 2020 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2020/12/15/cnbc-transcript-berkshire-hathaway-ceo-warren-buffett-and-goldman-sachs-ceo-david-solomon-speak-with-cnbcs-squawk-box-today-.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2023-squawk-box-three-hour-interview-in-t",
    "title": "Warren Buffett: Squawk Box three-hour interview in Tokyo, Japan (12 Apr 2023)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2023,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "12 Apr 2023 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2023/04/12/full-transcript-berkshire-hathaway-chairman-ceo-warren-buffett-speaks-with-cnbcs-becky-quick-on-squawk-box-today-.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2026-squawk-box-interview-with-becky-quic",
    "title": "Warren Buffett: Squawk Box interview with Becky Quick, his first after stepping down as CEO (31 Mar 2026)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2026,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "31 Mar 2026 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2026/03/31/cnbc-exclusive-transcript-berkshire-hathaway-chairman-warren-buffett-speaks-with-cnbcs-becky-quick-on-squawk-box-today.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2026-interview-with-becky-quick-during-th",
    "title": "Interview with Becky Quick during the 2026 annual meeting",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2026,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "2 May 2026 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2026/05/02/cnbc-transcript-berkshire-hathaway-chairman-warren-buffett-sits-down-with-cnbcs-becky-quick-during-the-2026-berkshire-hathaway-annual-meeting-today-.html",
    "featured": false
  },
  {
    "id": "sc-interviews-2026-squawk-box-interview-with-becky-quic-2",
    "title": "Warren Buffett: Squawk Box interview with Becky Quick (excerpts) (15 Jul 2026)",
    "author": "Warren Buffett",
    "type": "transcript",
    "year": 2026,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "15 Jul 2026 · CNBC.",
    "sourceName": "CNBC Official Transcript",
    "sourceUrl": "https://www.cnbc.com/2026/07/15/cnbc-exclusive-excerpts-berkshire-hathaway-chairman-warren-buffett-speaks-with-cnbcs-becky-quick-on-cnbcs-squawk-box-today.html",
    "featured": false
  },
  {
    "id": "sc-talks-1998-lecture-and-q-a-at-the-university-of",
    "title": "Warren Buffett: Lecture and Q&A at the University of Florida School of Business (15 Oct 1998)",
    "author": "Warren Buffett",
    "type": "speech",
    "year": 1998,
    "topics": [
      "Circle of Competence"
    ],
    "summary": "15 Oct 1998 · University of Florida · Notes taken by students at the session, as posted by Redfield, Blonsky & Starinsky (rbcpa.com). Not an official transcript.",
    "sourceName": "Archive PDF (141 KB) · University / Hearing Transcript",
    "sourceUrl": "docs/buffett/talks/1998-15-oct-1998-lecture-and-q-a-at-the-university-of-florida-school-of.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-talks-2001-lecture-and-q-a-at-the-university-of",
    "title": "Warren Buffett: Lecture and Q&A at the University of Georgia Terry College of Business (18 Jul 2001)",
    "author": "Warren Buffett",
    "type": "speech",
    "year": 2001,
    "topics": [
      "Circle of Competence"
    ],
    "summary": "18 Jul 2001 · University of Georgia Terry College of Business · Transcript as published by Speakola (speakola.com).",
    "sourceName": "Archive PDF (62 KB) · University / Hearing Transcript",
    "sourceUrl": "docs/buffett/talks/2001-18-jul-2001-lecture-and-q-a-at-the-university-of-georgia-terry-coll.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-talks-2005-q-a-with-vanderbilt-university-stude",
    "title": "Warren Buffett: Q&A with Vanderbilt University students in Omaha (28 Jan 2005)",
    "author": "Warren Buffett",
    "type": "speech",
    "year": 2005,
    "topics": [
      "Circle of Competence"
    ],
    "summary": "28 Jan 2005 · Vanderbilt University · Notes taken by students at the session, as posted by Redfield, Blonsky & Starinsky (rbcpa.com). Not an official transcript.",
    "sourceName": "Archive PDF (116 KB) · University / Hearing Transcript",
    "sourceUrl": "docs/buffett/talks/2005-28-jan-2005-q-a-with-vanderbilt-university-students-in-omaha.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-talks-2005-q-a-with-university-of-kansas-busine",
    "title": "Warren Buffett: Q&A with University of Kansas Business School students (6 May 2005)",
    "author": "Warren Buffett",
    "type": "speech",
    "year": 2005,
    "topics": [
      "Circle of Competence"
    ],
    "summary": "6 May 2005 · University of Kansas · Notes taken by students at the session, as posted by Redfield, Blonsky & Starinsky (rbcpa.com). Not an official transcript.",
    "sourceName": "Archive PDF (69 KB) · University / Hearing Transcript",
    "sourceUrl": "docs/buffett/talks/2005-6-may-2005-q-a-with-university-of-kansas-business-school-students.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-talks-2005-q-a-with-ucla-anderson-and-usc-marsh",
    "title": "Warren Buffett: Q&A with UCLA Anderson and USC Marshall Business students (7 Oct 2005)",
    "author": "Warren Buffett",
    "type": "speech",
    "year": 2005,
    "topics": [
      "Capital Allocation",
      "Circle of Competence"
    ],
    "summary": "7 Oct 2005 · UCLA Anderson & USC Marshall · Notes taken by students at the session, as posted by Redfield, Blonsky & Starinsky (rbcpa.com). Not an official transcript. Scanned copy; some characters may be wrong.",
    "sourceName": "Archive PDF (84 KB) · University / Hearing Transcript",
    "sourceUrl": "docs/buffett/talks/2005-7-oct-2005-q-a-with-ucla-anderson-and-usc-marshall-business-student.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-talks-2005-q-a-with-university-of-kansas-busine-2",
    "title": "Warren Buffett: Q&A with University of Kansas Business School students at Berkshire HQ (2 Dec 2005)",
    "author": "Warren Buffett",
    "type": "speech",
    "year": 2005,
    "topics": [
      "Circle of Competence",
      "Compounding"
    ],
    "summary": "2 Dec 2005 · University of Kansas · Notes taken by students at the session, as posted by Redfield, Blonsky & Starinsky (rbcpa.com). Not an official transcript.",
    "sourceName": "Archive PDF (65 KB) · University / Hearing Transcript",
    "sourceUrl": "docs/buffett/talks/2005-2-dec-2005-q-a-with-university-of-kansas-business-school-students-a.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-talks-2006-q-a-with-wharton-business-school-stu",
    "title": "Warren Buffett: Q&A with Wharton Business School students (17 Feb 2006)",
    "author": "Warren Buffett",
    "type": "speech",
    "year": 2006,
    "topics": [
      "Circle of Competence"
    ],
    "summary": "17 Feb 2006 · Wharton School · Notes taken by students at the session, as posted by Redfield, Blonsky & Starinsky (rbcpa.com). Not an official transcript.",
    "sourceName": "Archive PDF (79 KB) · University / Hearing Transcript",
    "sourceUrl": "docs/buffett/talks/2006-17-feb-2006-q-a-with-wharton-business-school-students.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-talks-2007-u-s-senate-finance-committee-testimo",
    "title": "Warren Buffett: U.S. Senate Finance Committee testimony on estate tax reform (14 Nov 2007)",
    "author": "Warren Buffett",
    "type": "speech",
    "year": 2007,
    "topics": [
      "Life & Ethics"
    ],
    "summary": "14 Nov 2007 · U.S. Senate Committee on Finance (printed hearing).",
    "sourceName": "Archive PDF (12.7 MB) · University / Hearing Transcript",
    "sourceUrl": "docs/buffett/talks/2007-14-nov-2007-u-s-senate-finance-committee-testimony-on-estate-tax-re.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-talks-2008-q-a-with-emory-university-business-s",
    "title": "Warren Buffett: Q&A with Emory University Business School students (15 Feb 2008)",
    "author": "Warren Buffett",
    "type": "speech",
    "year": 2008,
    "topics": [
      "Market Psychology",
      "Circle of Competence"
    ],
    "summary": "15 Feb 2008 · Emory University · Notes taken by students at the session, as posted by Redfield, Blonsky & Starinsky (rbcpa.com). Not an official transcript.",
    "sourceName": "Archive PDF (91 KB) · University / Hearing Transcript",
    "sourceUrl": "docs/buffett/talks/2008-15-feb-2008-q-a-with-emory-university-business-school-students.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-talks-2008-q-a-with-richard-ivey-school-of-busi",
    "title": "Warren Buffett: Q&A with Richard Ivey School of Business students in Omaha (31 Mar 2008)",
    "author": "Warren Buffett",
    "type": "speech",
    "year": 2008,
    "topics": [
      "Market Psychology",
      "Circle of Competence"
    ],
    "summary": "31 Mar 2008 · Ivey Business School · Notes by Dr. George Athanassakos, as posted by Redfield, Blonsky & Starinsky (rbcpa.com). Not an official transcript.",
    "sourceName": "Archive PDF (74 KB) · University / Hearing Transcript",
    "sourceUrl": "docs/buffett/talks/2008-31-mar-2008-q-a-with-richard-ivey-school-of-business-students-in-om.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-talks-2009-q-a-with-emory-university-goizueta-b",
    "title": "Warren Buffett: Q&A with Emory University Goizueta Business School students (26 Feb 2009)",
    "author": "Warren Buffett",
    "type": "speech",
    "year": 2009,
    "topics": [
      "Circle of Competence"
    ],
    "summary": "26 Feb 2009 · Emory Goizueta Business School · Notes by Dang Le, as posted by Redfield, Blonsky & Starinsky (rbcpa.com). Not an official transcript.",
    "sourceName": "Archive PDF (76 KB) · University / Hearing Transcript",
    "sourceUrl": "docs/buffett/talks/2009-26-feb-2009-q-a-with-emory-university-goizueta-business-school-stud.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-talks-2009-q-a-with-wharton-students-buffett-tr",
    "title": "Warren Buffett: Q&A with Wharton students (Buffett trek) (13 Mar 2009)",
    "author": "Warren Buffett",
    "type": "speech",
    "year": 2009,
    "topics": [
      "Circle of Competence"
    ],
    "summary": "13 Mar 2009 · Wharton School · Notes taken by students at the session, as posted by Redfield, Blonsky & Starinsky (rbcpa.com). Not an official transcript.",
    "sourceName": "Archive PDF (56 KB) · University / Hearing Transcript",
    "sourceUrl": "docs/buffett/talks/2009-13-mar-2009-q-a-with-wharton-students-buffett-trek.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-talks-2010-q-a-with-rice-university-students-in",
    "title": "Warren Buffett: Q&A with Rice University students in Omaha (2010)",
    "author": "Warren Buffett",
    "type": "speech",
    "year": 2010,
    "topics": [
      "Circle of Competence"
    ],
    "summary": "Rice University · Notes by John S. Reuwer, as posted by Redfield, Blonsky & Starinsky (rbcpa.com). Not an official transcript.",
    "sourceName": "Archive PDF (64 KB) · University / Hearing Transcript",
    "sourceUrl": "docs/buffett/talks/2010-q-a-with-rice-university-students-in-omaha.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-talks-2010-q-a-with-richard-ivey-school-of-busi",
    "title": "Warren Buffett: Q&A with Richard Ivey School of Business students in Omaha (26 Feb 2010)",
    "author": "Warren Buffett",
    "type": "speech",
    "year": 2010,
    "topics": [
      "Circle of Competence"
    ],
    "summary": "26 Feb 2010 · Ivey Business School · Notes by Dr. George Athanassakos, as posted by Redfield, Blonsky & Starinsky (rbcpa.com). Not an official transcript.",
    "sourceName": "Archive PDF (73 KB) · University / Hearing Transcript",
    "sourceUrl": "docs/buffett/talks/2010-26-feb-2010-q-a-with-richard-ivey-school-of-business-students-in-om.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-talks-2012-conversation-with-david-rubenstein-a",
    "title": "Warren Buffett: Conversation with David Rubenstein at the Economic Club of Washington (5 Jun 2012)",
    "author": "Warren Buffett",
    "type": "speech",
    "year": 2012,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "5 Jun 2012 · The Economic Club of Washington, D.C. (video and transcript).",
    "sourceName": "The Economic Club of Washington, D.C.",
    "sourceUrl": "https://www.economicclub.org/node/248",
    "featured": true
  },
  {
    "id": "sc-talks-2013-q-a-with-university-of-maryland-robe",
    "title": "Warren Buffett: Q&A with University of Maryland Robert H. Smith School of Business students (15 Nov 2013)",
    "author": "Warren Buffett",
    "type": "speech",
    "year": 2013,
    "topics": [
      "Circle of Competence"
    ],
    "summary": "15 Nov 2013 · University of Maryland · Notes by Prof. David Kass and Rahul Shah, as posted by Redfield, Blonsky & Starinsky (rbcpa.com). Not an official transcript.",
    "sourceName": "Archive PDF (73 KB) · University / Hearing Transcript",
    "sourceUrl": "docs/buffett/talks/2013-15-nov-2013-q-a-with-university-of-maryland-robert-h-smith-school-o.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-talks-2015-q-a-with-ivey-business-school-studen",
    "title": "Warren Buffett: Q&A with Ivey Business School students in Omaha (27 Feb 2015)",
    "author": "Warren Buffett",
    "type": "speech",
    "year": 2015,
    "topics": [
      "Circle of Competence"
    ],
    "summary": "27 Feb 2015 · Ivey Business School · Notes by Dr. George Athanassakos, as posted by Redfield, Blonsky & Starinsky (rbcpa.com). Not an official transcript.",
    "sourceName": "Archive PDF (73 KB) · University / Hearing Transcript",
    "sourceUrl": "docs/buffett/talks/2015-27-feb-2015-q-a-with-ivey-business-school-students-in-omaha.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-essays-1998-preface-to-the-sec-s-a-plain-english",
    "title": "Preface to the SEC’s A Plain English Handbook",
    "author": "Warren Buffett",
    "type": "article",
    "year": 1998,
    "topics": [
      "Capital Allocation",
      "Market Psychology"
    ],
    "summary": "Aug 1998 · U.S. Securities and Exchange Commission.",
    "sourceName": "Archive PDF (1.1 MB) · Primary Publication",
    "sourceUrl": "docs/buffett/essays/1998-aug-1998-preface-to-the-sec-s-a-plain-english-handbook.pdf",
    "featured": false,
    "localPdf": true
  },
  {
    "id": "sc-essays-2001-warren-buffett-on-the-stock-market",
    "title": "Warren Buffett on the Stock Market",
    "author": "Warren Buffett",
    "type": "article",
    "year": 2001,
    "topics": [
      "Market Psychology"
    ],
    "summary": "10 Dec 2001 · Fortune.",
    "sourceName": "Fortune Archive",
    "sourceUrl": "https://fortune.com/2001/12/10/warren-buffett-stock-market/",
    "featured": false
  },
  {
    "id": "sc-essays-2003-america-s-growing-trade-deficit-is-s",
    "title": "America’s Growing Trade Deficit Is Selling the Nation Out From Under Us",
    "author": "Warren Buffett",
    "type": "article",
    "year": 2003,
    "topics": [
      "Capital Allocation",
      "Compounding"
    ],
    "summary": "10 Nov 2003 · Fortune (Berkshire Hathaway's copy).",
    "sourceName": "Archive PDF (58 KB) · Primary Publication",
    "sourceUrl": "docs/buffett/essays/2003-10-nov-2003-america-s-growing-trade-deficit-is-selling-the-nation-o.pdf",
    "featured": false,
    "localPdf": true
  },
  {
    "id": "sc-essays-2004-fuzzy-math-and-stock-options",
    "title": "Fuzzy Math and Stock Options",
    "author": "Warren Buffett",
    "type": "article",
    "year": 2004,
    "topics": [
      "Capital Allocation",
      "Compounding"
    ],
    "summary": "6 Jul 2004 · The Washington Post (Berkshire Hathaway's copy).",
    "sourceName": "Archive PDF (17 KB) · Primary Publication",
    "sourceUrl": "docs/buffett/essays/2004-6-jul-2004-fuzzy-math-and-stock-options.pdf",
    "featured": false,
    "localPdf": true
  },
  {
    "id": "sc-special-1997-a-message-from-warren-e-buffett-geic",
    "title": "A message from Warren E. Buffett (GEICO and Borsheim’s) (1997)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 1997,
    "topics": [
      "Compounding"
    ],
    "summary": "Berkshire Hathaway Inc..",
    "sourceName": "Berkshire Hathaway Official",
    "sourceUrl": "https://www.berkshirehathaway.com/message.html",
    "featured": false
  },
  {
    "id": "sc-special-1999-memo-on-the-rights-and-prices-of-cla",
    "title": "Memo on the rights and prices of Class A and Class B stock (Feb 1999)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 1999,
    "topics": [
      "Capital Allocation",
      "Circle of Competence",
      "Compounding"
    ],
    "summary": "Feb 1999 · Berkshire Hathaway Inc..",
    "sourceName": "Archive PDF (11 KB) · Berkshire Hathaway Primary",
    "sourceUrl": "docs/buffett/special/1999-feb-1999-memo-on-the-rights-and-prices-of-class-a-and-class-b-sto.pdf",
    "featured": false,
    "localPdf": true
  },
  {
    "id": "sc-special-2001-memo-to-berkshire-managers-after-sep",
    "title": "Memo to Berkshire managers after September 11 (26 Sep 2001)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 2001,
    "topics": [
      "Compounding"
    ],
    "summary": "26 Sep 2001 · Berkshire Hathaway Inc..",
    "sourceName": "Berkshire Hathaway Official",
    "sourceUrl": "https://www.berkshirehathaway.com/2001ar/memo.html",
    "featured": false
  },
  {
    "id": "sc-special-2006-philanthropic-pledge-letter-to-the-b",
    "title": "Philanthropic pledge letter to the Bill and Melinda Gates Foundation (26 Jun 2006)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 2006,
    "topics": [
      "Life & Ethics",
      "Compounding"
    ],
    "summary": "26 Jun 2006 · Berkshire Hathaway Inc..",
    "sourceName": "Archive PDF (16 KB) · Berkshire Hathaway Primary",
    "sourceUrl": "docs/buffett/special/2006-26-jun-2006-philanthropic-pledge-letter-to-the-bill-and-melinda-gat.pdf",
    "featured": false,
    "localPdf": true
  },
  {
    "id": "sc-special-2006-philanthropic-pledge-letter-to-the-h",
    "title": "Philanthropic pledge letter to the Howard G. Buffett Foundation (26 Jun 2006)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 2006,
    "topics": [
      "Life & Ethics",
      "Compounding"
    ],
    "summary": "26 Jun 2006 · Berkshire Hathaway Inc..",
    "sourceName": "Archive PDF (16 KB) · Berkshire Hathaway Primary",
    "sourceUrl": "docs/buffett/special/2006-26-jun-2006-philanthropic-pledge-letter-to-the-howard-g-buffett-fou.pdf",
    "featured": false,
    "localPdf": true
  },
  {
    "id": "sc-special-2006-philanthropic-pledge-letter-to-the-n",
    "title": "Philanthropic pledge letter to the NoVo Foundation (26 Jun 2006)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 2006,
    "topics": [
      "Life & Ethics",
      "Compounding"
    ],
    "summary": "26 Jun 2006 · Berkshire Hathaway Inc..",
    "sourceName": "Archive PDF (16 KB) · Berkshire Hathaway Primary",
    "sourceUrl": "docs/buffett/special/2006-26-jun-2006-philanthropic-pledge-letter-to-the-novo-foundation.pdf",
    "featured": false,
    "localPdf": true
  },
  {
    "id": "sc-special-2006-philanthropic-pledge-letter-to-the-s",
    "title": "Philanthropic pledge letter to the Sherwood Foundation (26 Jun 2006)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 2006,
    "topics": [
      "Life & Ethics",
      "Compounding"
    ],
    "summary": "26 Jun 2006 · Berkshire Hathaway Inc..",
    "sourceName": "Archive PDF (15 KB) · Berkshire Hathaway Primary",
    "sourceUrl": "docs/buffett/special/2006-26-jun-2006-philanthropic-pledge-letter-to-the-sherwood-foundation.pdf",
    "featured": false,
    "localPdf": true
  },
  {
    "id": "sc-special-2006-philanthropic-pledge-letter-to-the-s-2",
    "title": "Philanthropic pledge letter to the Susan Thompson Buffett Foundation (26 Jun 2006)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 2006,
    "topics": [
      "Life & Ethics",
      "Compounding"
    ],
    "summary": "26 Jun 2006 · Berkshire Hathaway Inc..",
    "sourceName": "Archive PDF (15 KB) · Berkshire Hathaway Primary",
    "sourceUrl": "docs/buffett/special/2006-26-jun-2006-philanthropic-pledge-letter-to-the-susan-thompson-buffe.pdf",
    "featured": false,
    "localPdf": true
  },
  {
    "id": "sc-special-2012-letter-pledging-more-berkshire-stock",
    "title": "Letter pledging more Berkshire stock to his children’s foundations (30 Aug 2012)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 2012,
    "topics": [
      "Life & Ethics",
      "Compounding"
    ],
    "summary": "30 Aug 2012 · Berkshire Hathaway Inc..",
    "sourceName": "Archive PDF (12 KB) · Berkshire Hathaway Primary",
    "sourceUrl": "docs/buffett/special/2012-30-aug-2012-letter-pledging-more-berkshire-stock-to-his-children-s.pdf",
    "featured": false,
    "localPdf": true
  },
  {
    "id": "sc-special-2014-statement-by-warren-e-buffett",
    "title": "Statement by Warren E. Buffett (20 Aug 2014)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 2014,
    "topics": [
      "Compounding"
    ],
    "summary": "20 Aug 2014 · Berkshire Hathaway Inc..",
    "sourceName": "Archive PDF (7 KB) · Berkshire Hathaway Primary",
    "sourceUrl": "docs/buffett/special/2014-20-aug-2014-statement-by-warren-e-buffett.pdf",
    "featured": false,
    "localPdf": true
  },
  {
    "id": "sc-special-2014-memo-to-berkshire-managers-the-all-s",
    "title": "Memo to Berkshire managers, ‘the All-Stars’, on reputation and succession (19 Dec 2014)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 2014,
    "topics": [
      "Life & Ethics",
      "Compounding"
    ],
    "summary": "19 Dec 2014 · Fortune (2025), memo in full.",
    "sourceName": "Fortune Archive",
    "sourceUrl": "https://fortune.com/2025/08/06/one-page-memo-billionaire-warren-buffett-sent-to-berkshire-hathaway-managers-every-two-years-for-over-25-years-reputation-over-profit/",
    "featured": false
  },
  {
    "id": "sc-special-2021-comments-on-his-annual-gift-to-five-",
    "title": "Comments on his annual gift to five foundations (23 Jun 2021)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 2021,
    "topics": [
      "Life & Ethics",
      "Compounding"
    ],
    "summary": "23 Jun 2021 · Berkshire Hathaway Inc..",
    "sourceName": "Archive PDF (167 KB) · Berkshire Hathaway Primary",
    "sourceUrl": "docs/buffett/special/2021-23-jun-2021-comments-on-his-annual-gift-to-five-foundations.pdf",
    "featured": false,
    "localPdf": true
  },
  {
    "id": "sc-special-2022-statement-on-annual-philanthropic-co",
    "title": "Statement on annual philanthropic contribution (14 Jun 2022)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 2022,
    "topics": [
      "Life & Ethics",
      "Compounding"
    ],
    "summary": "14 Jun 2022 · Berkshire Hathaway Inc..",
    "sourceName": "Archive PDF (88 KB) · Berkshire Hathaway Primary",
    "sourceUrl": "docs/buffett/special/2022-14-jun-2022-statement-on-annual-philanthropic-contribution.pdf",
    "featured": false,
    "localPdf": true
  },
  {
    "id": "sc-special-2023-statement-on-annual-philanthropic-co",
    "title": "Statement on annual philanthropic contribution (21 Jun 2023)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 2023,
    "topics": [
      "Life & Ethics",
      "Compounding"
    ],
    "summary": "21 Jun 2023 · Berkshire Hathaway Inc..",
    "sourceName": "Archive PDF (192 KB) · Berkshire Hathaway Primary",
    "sourceUrl": "docs/buffett/special/2023-21-jun-2023-statement-on-annual-philanthropic-contribution.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-special-2023-thanksgiving-letter-to-shareholders",
    "title": "Thanksgiving letter to shareholders (21 Nov 2023)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 2023,
    "topics": [
      "Life & Ethics",
      "Compounding"
    ],
    "summary": "21 Nov 2023 · Berkshire Hathaway Inc..",
    "sourceName": "Archive PDF (271 KB) · Berkshire Hathaway Primary",
    "sourceUrl": "docs/buffett/special/2023-21-nov-2023-thanksgiving-letter-to-shareholders.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-special-2023-statement-on-the-passing-of-charlie-",
    "title": "Statement on the passing of Charlie Munger (28 Nov 2023)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 2023,
    "topics": [
      "Compounding"
    ],
    "summary": "28 Nov 2023 · Berkshire Hathaway Inc..",
    "sourceName": "Archive PDF (188 KB) · Berkshire Hathaway Primary",
    "sourceUrl": "docs/buffett/special/2023-28-nov-2023-statement-on-the-passing-of-charlie-munger.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-special-2024-statement-on-annual-philanthropic-co",
    "title": "Statement on annual philanthropic contribution (28 Jun 2024)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 2024,
    "topics": [
      "Life & Ethics",
      "Compounding"
    ],
    "summary": "28 Jun 2024 · Berkshire Hathaway Inc..",
    "sourceName": "Archive PDF (197 KB) · Berkshire Hathaway Primary",
    "sourceUrl": "docs/buffett/special/2024-28-jun-2024-statement-on-annual-philanthropic-contribution.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-special-2024-statement-regarding-fraudulent-claim",
    "title": "Statement regarding fraudulent claims of endorsements (23 Oct 2024)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 2024,
    "topics": [
      "Compounding"
    ],
    "summary": "23 Oct 2024 · Berkshire Hathaway Inc..",
    "sourceName": "Archive PDF (92 KB) · Berkshire Hathaway Primary",
    "sourceUrl": "docs/buffett/special/2024-23-oct-2024-statement-regarding-fraudulent-claims-of-endorsements.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-special-2024-thanksgiving-letter-to-shareholders",
    "title": "Thanksgiving letter to shareholders (25 Nov 2024)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 2024,
    "topics": [
      "Life & Ethics",
      "Compounding"
    ],
    "summary": "25 Nov 2024 · Berkshire Hathaway Inc..",
    "sourceName": "Archive PDF (287 KB) · Berkshire Hathaway Primary",
    "sourceUrl": "docs/buffett/special/2024-25-nov-2024-thanksgiving-letter-to-shareholders.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-special-2025-statement-on-annual-philanthropic-co",
    "title": "Statement on annual philanthropic contribution (27 Jun 2025)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 2025,
    "topics": [
      "Life & Ethics",
      "Compounding"
    ],
    "summary": "27 Jun 2025 · Berkshire Hathaway Inc..",
    "sourceName": "Archive PDF (200 KB) · Berkshire Hathaway Primary",
    "sourceUrl": "docs/buffett/special/2025-27-jun-2025-statement-on-annual-philanthropic-contribution.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-partnership-1961-mid-year-letter-1961",
    "title": "Buffett Partnership, Ltd. — Mid-year letter, 1961 (22 Jul 1961)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 1961,
    "topics": [
      "Capital Allocation"
    ],
    "summary": "22 Jul 1961 · Buffett Partnership, Ltd..",
    "sourceName": "Archive PDF (93 KB) · Buffett Partnership, Ltd.",
    "sourceUrl": "docs/buffett/partnership/1961-22-jul-1961-mid-year-letter-1961.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-partnership-1962-mid-year-letter-1962",
    "title": "Buffett Partnership, Ltd. — Mid-year letter, 1962 (6 Jul 1962)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 1962,
    "topics": [
      "Capital Allocation"
    ],
    "summary": "6 Jul 1962 · Buffett Partnership, Ltd..",
    "sourceName": "Archive PDF (98 KB) · Buffett Partnership, Ltd.",
    "sourceUrl": "docs/buffett/partnership/1962-6-jul-1962-mid-year-letter-1962.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-partnership-1962-november-letter-1962",
    "title": "Buffett Partnership, Ltd. — November letter, 1962 (1 Nov 1962)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 1962,
    "topics": [
      "Capital Allocation"
    ],
    "summary": "1 Nov 1962 · Buffett Partnership, Ltd..",
    "sourceName": "Archive PDF (101 KB) · Buffett Partnership, Ltd.",
    "sourceUrl": "docs/buffett/partnership/1962-1-nov-1962-november-letter-1962.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-partnership-1963-mid-year-letter-1963",
    "title": "Buffett Partnership, Ltd. — Mid-year letter, 1963 (10 Jul 1963)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 1963,
    "topics": [
      "Capital Allocation"
    ],
    "summary": "10 Jul 1963 · Buffett Partnership, Ltd..",
    "sourceName": "Archive PDF (113 KB) · Buffett Partnership, Ltd.",
    "sourceUrl": "docs/buffett/partnership/1963-10-jul-1963-mid-year-letter-1963.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-partnership-1963-november-letter-1963",
    "title": "Buffett Partnership, Ltd. — November letter, 1963 (6 Nov 1963)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 1963,
    "topics": [
      "Capital Allocation"
    ],
    "summary": "6 Nov 1963 · Buffett Partnership, Ltd..",
    "sourceName": "Archive PDF (57 KB) · Buffett Partnership, Ltd.",
    "sourceUrl": "docs/buffett/partnership/1963-6-nov-1963-november-letter-1963.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-partnership-1964-mid-year-letter-1964",
    "title": "Buffett Partnership, Ltd. — Mid-year letter, 1964 (8 Jul 1964)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 1964,
    "topics": [
      "Capital Allocation"
    ],
    "summary": "8 Jul 1964 · Buffett Partnership, Ltd..",
    "sourceName": "Archive PDF (97 KB) · Buffett Partnership, Ltd.",
    "sourceUrl": "docs/buffett/partnership/1964-8-jul-1964-mid-year-letter-1964.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-partnership-1965-annual-letter-for-1964",
    "title": "Buffett Partnership, Ltd. — Annual letter for 1964 (18 Jan 1965)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 1965,
    "topics": [
      "Capital Allocation"
    ],
    "summary": "18 Jan 1965 · Buffett Partnership, Ltd..",
    "sourceName": "Archive PDF (134 KB) · Buffett Partnership, Ltd.",
    "sourceUrl": "docs/buffett/partnership/1965-18-jan-1965-annual-letter-for-1964.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-partnership-1965-mid-year-letter-1965",
    "title": "Buffett Partnership, Ltd. — Mid-year letter, 1965 (9 Jul 1965)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 1965,
    "topics": [
      "Capital Allocation"
    ],
    "summary": "9 Jul 1965 · Buffett Partnership, Ltd..",
    "sourceName": "Archive PDF (97 KB) · Buffett Partnership, Ltd.",
    "sourceUrl": "docs/buffett/partnership/1965-9-jul-1965-mid-year-letter-1965.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-partnership-1965-november-letter-1965",
    "title": "Buffett Partnership, Ltd. — November letter, 1965 (1 Nov 1965)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 1965,
    "topics": [
      "Capital Allocation"
    ],
    "summary": "1 Nov 1965 · Buffett Partnership, Ltd..",
    "sourceName": "Archive PDF (88 KB) · Buffett Partnership, Ltd.",
    "sourceUrl": "docs/buffett/partnership/1965-1-nov-1965-november-letter-1965.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-partnership-1966-mid-year-letter-1966",
    "title": "Buffett Partnership, Ltd. — Mid-year letter, 1966 (12 Jul 1966)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 1966,
    "topics": [
      "Capital Allocation"
    ],
    "summary": "12 Jul 1966 · Buffett Partnership, Ltd..",
    "sourceName": "Archive PDF (100 KB) · Buffett Partnership, Ltd.",
    "sourceUrl": "docs/buffett/partnership/1966-12-jul-1966-mid-year-letter-1966.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-partnership-1966-november-letter-1966",
    "title": "Buffett Partnership, Ltd. — November letter, 1966 (1 Nov 1966)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 1966,
    "topics": [
      "Capital Allocation"
    ],
    "summary": "1 Nov 1966 · Buffett Partnership, Ltd. · Scan of the original.",
    "sourceName": "Archive PDF (158 KB) · Buffett Partnership, Ltd.",
    "sourceUrl": "docs/buffett/partnership/1966-1-nov-1966-november-letter-1966.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-partnership-1967-mid-year-letter-1967",
    "title": "Buffett Partnership, Ltd. — Mid-year letter, 1967 (12 Jul 1967)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 1967,
    "topics": [
      "Capital Allocation"
    ],
    "summary": "12 Jul 1967 · Buffett Partnership, Ltd..",
    "sourceName": "Archive PDF (93 KB) · Buffett Partnership, Ltd.",
    "sourceUrl": "docs/buffett/partnership/1967-12-jul-1967-mid-year-letter-1967.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-partnership-1967-october-letter-1967",
    "title": "Buffett Partnership, Ltd. — October letter, 1967 (9 Oct 1967)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 1967,
    "topics": [
      "Capital Allocation"
    ],
    "summary": "9 Oct 1967 · Buffett Partnership, Ltd..",
    "sourceName": "Archive PDF (68 KB) · Buffett Partnership, Ltd.",
    "sourceUrl": "docs/buffett/partnership/1967-9-oct-1967-october-letter-1967.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-partnership-1967-november-letter-1967",
    "title": "Buffett Partnership, Ltd. — November letter, 1967 (1 Nov 1967)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 1967,
    "topics": [
      "Capital Allocation"
    ],
    "summary": "1 Nov 1967 · Buffett Partnership, Ltd. · Scan of the original.",
    "sourceName": "Archive PDF (87 KB) · Buffett Partnership, Ltd.",
    "sourceUrl": "docs/buffett/partnership/1967-1-nov-1967-november-letter-1967.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-partnership-1968-mid-year-letter-1968",
    "title": "Buffett Partnership, Ltd. — Mid-year letter, 1968 (11 Jul 1968)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 1968,
    "topics": [
      "Capital Allocation"
    ],
    "summary": "11 Jul 1968 · Buffett Partnership, Ltd..",
    "sourceName": "Archive PDF (95 KB) · Buffett Partnership, Ltd.",
    "sourceUrl": "docs/buffett/partnership/1968-11-jul-1968-mid-year-letter-1968.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-partnership-1968-november-letter-1968",
    "title": "Buffett Partnership, Ltd. — November letter, 1968 (1 Nov 1968)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 1968,
    "topics": [
      "Capital Allocation"
    ],
    "summary": "1 Nov 1968 · Buffett Partnership, Ltd. · Scan of the original.",
    "sourceName": "Archive PDF (90 KB) · Buffett Partnership, Ltd.",
    "sourceUrl": "docs/buffett/partnership/1968-1-nov-1968-november-letter-1968.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-partnership-1969-letter-to-partners",
    "title": "Buffett Partnership, Ltd. — Letter to partners (9 Oct 1969)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 1969,
    "topics": [
      "Capital Allocation"
    ],
    "summary": "9 Oct 1969 · Buffett Partnership, Ltd..",
    "sourceName": "Archive PDF (71 KB) · Buffett Partnership, Ltd.",
    "sourceUrl": "docs/buffett/partnership/1969-9-oct-1969-letter-to-partners.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-partnership-1969-letter-to-partners-2",
    "title": "Buffett Partnership, Ltd. — Letter to partners (5 Dec 1969)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 1969,
    "topics": [
      "Capital Allocation"
    ],
    "summary": "5 Dec 1969 · Buffett Partnership, Ltd..",
    "sourceName": "Archive PDF (66 KB) · Buffett Partnership, Ltd.",
    "sourceUrl": "docs/buffett/partnership/1969-5-dec-1969-letter-to-partners.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-partnership-1969-letter-to-partners-3",
    "title": "Buffett Partnership, Ltd. — Letter to partners (26 Dec 1969)",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 1969,
    "topics": [
      "Capital Allocation"
    ],
    "summary": "26 Dec 1969 · Buffett Partnership, Ltd..",
    "sourceName": "Archive PDF (66 KB) · Buffett Partnership, Ltd.",
    "sourceUrl": "docs/buffett/partnership/1969-26-dec-1969-letter-to-partners.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-superinvestors-2014-nomad-investment-partnership-letters",
    "title": "Nomad Investment Partnership — Full Collection of Letters (2001–2014)",
    "author": "Nick Sleep & Qais Zakaria",
    "type": "letter",
    "year": 2014,
    "topics": [
      "Economic Moats",
      "Compounding",
      "Capital Allocation"
    ],
    "summary": "Complete 2001–2014 Nomad Investment Partnership letters released by the I.G.Y. Foundation—coining 'Scale Economies Shared' (Costco, Amazon, Berkshire Hathaway), destination analysis, and multi-decade patience.",
    "sourceName": "Archive PDF (4.0 MB) · I.G.Y. Foundation Official Release",
    "sourceUrl": "docs/superinvestors/nomad-investment-partnership-letters-2001-2014.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-buffett-all-berkshire-letters-omnibus-pdf",
    "title": "All Berkshire Hathaway Shareholder Letters — Single-File Omnibus Compilation PDF",
    "author": "Warren Buffett",
    "type": "letter",
    "year": 2021,
    "topics": [
      "Capital Allocation",
      "Compounding",
      "Economic Moats"
    ],
    "summary": "Complete multi-decade Berkshire Hathaway Shareholder Letters bound into a single searchable PDF for offline study and full-text searching.",
    "sourceName": "Archive PDF (8.8 MB) · Complete Omnibus Compilation",
    "sourceUrl": "docs/buffett/special/all-berkshire-hathaway-letters-omnibus.pdf",
    "featured": true,
    "localPdf": true
  },
  {
    "id": "sc-munger-worldly-partners-drive-folder",
    "title": "Charlie Munger Primary Archive Folder — Blue Chip Stamps, Wesco & Essays (Google Drive)",
    "author": "Charlie Munger",
    "type": "letter",
    "year": 2023,
    "topics": [
      "Mental Models",
      "Capital Allocation",
      "Life & Ethics"
    ],
    "summary": "Curated Worldly Partners Google Drive vault of Charlie Munger's Blue Chip Stamps letters, Wesco Financial letters, Daily Journal transcripts, and rare primary essays.",
    "sourceName": "Worldly Partners — Charlie's Section (Google Drive)",
    "sourceUrl": "https://drive.google.com/drive/folders/1ujd6rZaRyMbsn2zEhqUoKsUhtzL_R09j",
    "featured": true
  },
  {
    "id": "sc-superinvestors-2022-cas-investment-partners-april",
    "title": "CAS Investment Partners — April 2022 Letter to Partners",
    "author": "Clifford Sosin (CAS Investment Partners)",
    "type": "letter",
    "year": 2022,
    "topics": [
      "Capital Allocation",
      "Market Psychology",
      "Compounding"
    ],
    "summary": "Concentrated value investor Clifford Sosin's April 2022 partner letter examining business fundamentals, market drawdowns, and long-term intrinsic value.",
    "sourceName": "Archive PDF (1.6 MB) · CAS Investment Partners",
    "sourceUrl": "docs/superinvestors/cas-investment-partners-april-2022-letter.pdf",
    "featured": false,
    "localPdf": true
  },
  {
    "id": "sc-superinvestors-2022-cas-investment-partners-july",
    "title": "CAS Investment Partners — July 2022 Letter to Partners",
    "author": "Clifford Sosin (CAS Investment Partners)",
    "type": "letter",
    "year": 2022,
    "topics": [
      "Capital Allocation",
      "Market Psychology",
      "Circle of Competence"
    ],
    "summary": "Clifford Sosin's July 2022 partner letter covering portfolio concentration, asymmetric risk-reward, and navigating macro volatility through bottom-up research.",
    "sourceName": "Archive PDF (552 KB) · CAS Investment Partners",
    "sourceUrl": "docs/superinvestors/cas-investment-partners-july-2022-letter.pdf",
    "featured": false,
    "localPdf": true
  },
  {
    "id": "sc-superinvestors-2026-greenhaven-road-letters",
    "title": "Greenhaven Road Capital — Recent Partner Letters & Investment Theses (2024–2026)",
    "author": "Scott Miller (Greenhaven Road Capital)",
    "type": "letter",
    "year": 2026,
    "topics": [
      "Capital Allocation",
      "Compounding",
      "Circle of Competence"
    ],
    "summary": "Collection of Scott Miller's concentrated small-cap value letters and investment theses for Greenhaven Road Capital (Dec 2024 – Sep 2026).",
    "sourceName": "HF Best Ideas — Greenhaven Road Archive",
    "sourceUrl": "https://www.hfbestideas.com/fund/greenhaven-road-capital",
    "featured": false
  },
  {
    "id": "sc-superinvestors-2025-rv-capital-agm-notes",
    "title": "RV Capital (Robert Vinall) — Annual Meeting Q&As & Research Notes",
    "author": "Robert Vinall (RV Capital)",
    "type": "transcript",
    "year": 2025,
    "topics": [
      "Compounding",
      "Economic Moats",
      "Life & Ethics"
    ],
    "summary": "Annual meeting Q&As, interviews, and study notes on Robert Vinall's RV Capital—known for concentrated long-term compounding and transparent investor communication.",
    "sourceName": "Good Investing — RV Capital Archive",
    "sourceUrl": "https://www.good-investing.net/tag/rv-capital/",
    "featured": false
  },
  {
    "id": "sc-superinvestors-2025-ezras-notes-fund-letter-archive",
    "title": "Ezra's Notes — Free Public Hedge Fund & Value Manager Letter Directory",
    "author": "Value Investing Community",
    "type": "article",
    "year": 2025,
    "topics": [
      "Capital Allocation",
      "Circle of Competence"
    ],
    "summary": "Curated public index tracking free investor letters published directly on value-oriented fund manager websites across global markets.",
    "sourceName": "Ezra's Notes",
    "sourceUrl": "https://www.ezrasnotes.com/p/i-built-a-free-archive-of-the-fund",
    "featured": false
  },
  {
    "id": "sc-superinvestors-2025-gurufocus-q1-fund-letters",
    "title": "GuruFocus — Q1 2025 Value Fund & Hedge Fund Letters Index",
    "author": "Various Value Investors",
    "type": "letter",
    "year": 2025,
    "topics": [
      "Market Psychology",
      "Capital Allocation"
    ],
    "summary": "Quarterly compendium of publicly released Q1 2025 value investing fund letters and portfolio theses aggregated on GuruFocus.",
    "sourceName": "GuruFocus Fund Letters",
    "sourceUrl": "https://www.gurufocus.com/fund-letters/2025Q1",
    "featured": false
  }
];

  window.ARCHIVE_SHELVES_ADDITIONS = ADDITIONS;

  if (Array.isArray(window.ARCHIVE_CATALOG)) {
    const existingIds = new Set(window.ARCHIVE_CATALOG.map((item) => item.id));
    const existingUrls = new Set(
      window.ARCHIVE_CATALOG.map((item) => (item.sourceUrl || "").toLowerCase().replace(/\/$/, ""))
    );
    for (const doc of ADDITIONS) {
      const normUrl = (doc.sourceUrl || "").toLowerCase().replace(/\/$/, "");
      if (!existingIds.has(doc.id) && !existingUrls.has(normUrl)) {
        window.ARCHIVE_CATALOG.push(doc);
        existingIds.add(doc.id);
        existingUrls.add(normUrl);
      }
    }
  }
})();

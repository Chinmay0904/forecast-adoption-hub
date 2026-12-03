import type { CommunicationMessage } from '../types';

/** Five ready-to-use communication drafts, editable in the browser. */
export const MESSAGES: CommunicationMessage[] = [
  {
    id: 'msg-board',
    audience: 'Board Members',
    stakeholderId: 'board',
    purpose: 'Align executives on business value, risk and progress.',
    channel: 'Executive review and monthly steering pack',
    timing: 'Monthly, starting in Week 1',
    subject: 'Demand Forecasting Project – Business Alignment and Progress',
    content:
      'The demand forecasting initiative aims to improve demand visibility and strengthen coordination between production, sales and procurement.\n\nThe project will be introduced through a controlled engagement and adoption plan, with clear accountability for business decisions.\n\nThe forecasting model will support planning decisions rather than automatically replace existing approval processes.\n\nWe will monitor forecast performance, operational impact, stakeholder feedback and measurable business benefits throughout implementation.\n\nRegular reviews will highlight project risks, required interventions and progress towards adoption targets.',
    expectedAction:
      'Endorse the phased rollout and review the risk and benefit summary at each monthly executive review.',
  },
  {
    id: 'msg-planners',
    audience: 'Production Planners',
    stakeholderId: 'production-planners',
    purpose: 'Reduce fear of losing authority and invite planners into co-design.',
    channel: 'Planner forum, workshop and printed briefing',
    timing: 'Before the Week 3 workshop, repeated in Week 5',
    subject: 'Working Together with the New Demand Forecasting System',
    content:
      'The new forecasting model is being introduced to support your planning work, not to remove your experience or decision-making responsibility.\n\nYour understanding of customer behaviour, production limitations and operational conditions remains important.\n\nThe system will provide additional demand information to help identify trends and planning risks.\n\nYou will continue to follow approved planning and override procedures, and your feedback will help improve the system.\n\nWe will conduct regular planner forums where you can share problems, ask questions and suggest improvements.',
    expectedAction:
      'Attend the co-design workshop, bring real planning examples and nominate one planner per shift for the forum.',
  },
  {
    id: 'msg-shopfloor',
    audience: 'Shop-floor Staff',
    stakeholderId: 'production-planners',
    purpose: 'Explain the change in simple language and direct questions to supervisors.',
    channel: 'Tamil toolbox talks, notice boards and supervisor discussions',
    timing: 'Week 7 pilot briefings, repeated monthly',
    subject: 'புதிய Demand Forecasting System',
    tamilSubject: 'புதிய Demand Forecasting System',
    content:
      'புதிய Demand Forecasting System, எதிர்காலத் தேவையை முன்கூட்டியே கணிக்க உதவும்.\n\nஇதன் மூலம் உற்பத்தித் திட்டமிடல் மற்றும் மூலப்பொருள் தேவையை மேம்படுத்த முடியும்.\n\nஇந்த System உங்களுடைய அனுபவத்தை மாற்றுவதற்காக அல்ல. வேலைத் திட்டமிடலுக்கு கூடுதல் தகவல் வழங்குவதற்காக அறிமுகப்படுத்தப்படுகிறது.\n\nஉங்களுக்கு ஏதேனும் சந்தேகம் அல்லது கவலை இருந்தால், உங்கள் Supervisor அல்லது Project Team-ஐ அணுகலாம்.',
    tamilContent:
      'புதிய Demand Forecasting System, எதிர்காலத் தேவையை முன்கூட்டியே கணிக்க உதவும்.\n\nஇதன் மூலம் உற்பத்தித் திட்டமிடல் மற்றும் மூலப்பொருள் தேவையை மேம்படுத்த முடியும்.\n\nஇந்த System உங்களுடைய அனுபவத்தை மாற்றுவதற்காக அல்ல. வேலைத் திட்டமிடலுக்கு கூடுதல் தகவல் வழங்குவதற்காக அறிமுகப்படுத்தப்படுகிறது.\n\nஉங்களுக்கு ஏதேனும் சந்தேகம் அல்லது கவலை இருந்தால், உங்கள் Supervisor அல்லது Project Team-ஐ அணுகலாம்.',
    englishTranslation:
      'The new demand forecasting system helps estimate future demand in advance.\n\nIt supports better production planning and raw material planning.\n\nThe system is not intended to replace your experience. It provides additional information to support work planning.\n\nFor questions or concerns, contact your supervisor or project team.',
    expectedAction:
      'Attend the toolbox talk and raise doubts with the supervisor or the project team instead of relying on rumour.',
  },
  {
    id: 'msg-sales-procurement',
    audience: 'Sales and Procurement',
    stakeholderId: 'sales',
    purpose: 'Set expectations for how each team uses forecast information.',
    channel: 'Sales planning meeting and procurement review',
    timing: 'Every two weeks from Week 2',
    subject: 'Improving Coordination Through Demand Forecasting',
    content:
      'The new forecasting process aims to improve visibility of expected customer demand and upcoming material requirements.\n\nSales teams should continue to communicate customer orders, seasonal changes and market updates.\n\nProcurement teams should use forecast information to support material planning while considering supplier lead times, inventory levels and approved purchasing procedures.\n\nForecast values should be treated as planning estimates rather than confirmed customer orders or purchase commitments.\n\nRegular coordination between both teams will help identify changes early.',
    expectedAction:
      'Sales share seasonal intelligence at each review; Procurement use forecast ranges within approved purchasing procedures.',
  },
  {
    id: 'msg-supplier',
    audience: 'Key Yarn Supplier',
    stakeholderId: 'yarn-supplier',
    purpose: 'Share indicative demand without implying a purchase commitment.',
    channel: 'Formal email and supplier review',
    timing: 'Monthly, first issued in Week 4',
    subject: 'Improving Yarn Demand Visibility Through Forecasting',
    content:
      'As part of our demand forecasting initiative, we aim to improve visibility of our expected yarn requirements.\n\nSharing forecast information will help support early discussions about availability, lead times and supply planning.\n\nForecast information is indicative and does not represent a confirmed purchase order or binding commitment.\n\nAll actual procurement commitments will continue to follow the existing approved purchase order process.\n\nWe welcome your feedback on lead times, availability and supply-related risks.',
    expectedAction:
      'Acknowledge that forecasts are provisional and share lead-time or availability constraints through the Procurement team.',
  },
];

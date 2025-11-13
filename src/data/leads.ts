import { Lead } from '../types';

export const leads: Lead[] = [
  {
    id: 'LD-2045',
    name: 'Adriana Cooper',
    email: 'adriana@email.com',
    phone: '+1 (312) 555-2074',
    source: 'Instagram',
    status: 'Booked',
    dateBooked: '2024-07-28T14:30:00Z',
    createdAt: '2024-07-24T10:15:00Z',
    qualification: {
      q1Income: '$120K / year',
      q2Outcome: 'Replace 60% of agency clients with evergreen coaching',
      q3Roadblock: 'Unclear messaging + inconsistent inbound engine',
      hasBudget: true
    },
    aiSummary:
      'Adriana is a seasoned agency owner looking to productize her consulting. Excited about AI automations and has immediate hiring authority.',
    aiSummaryHistory: [
      {
        timestamp: '2024-07-25T09:00:00Z',
        body: 'Initial discovery email sent with pre-workshop guide.'
      },
      {
        timestamp: '2024-07-28T15:00:00Z',
        body: 'Confirmed strategy call. Shared Calendly + Airtable sync status.'
      }
    ],
    communication: [
      {
        channel: 'Email',
        subject: 'Strategy workshop confirmation',
        preview: 'Excited to dig into the GTM playbook tomorrow...',
        timestamp: '2024-07-28T15:00:00Z',
        sentiment: 'positive'
      },
      {
        channel: 'SMS',
        subject: 'Reminder',
        preview: 'Just a reminder for tomorrow’s workshop...',
        timestamp: '2024-07-27T19:00:00Z',
        sentiment: 'neutral'
      }
    ],
    aiScore: 87,
    conversionProbability: 0.72,
    noShowRisk: 0.13,
    location: 'Chicago, IL',
    revenuePotential: 12500
  },
  {
    id: 'LD-2046',
    name: 'Marcus Hill',
    email: 'marcus@email.com',
    phone: '+1 (917) 555-8923',
    source: 'Referral',
    status: 'Customer',
    dateBooked: '2024-07-20T16:00:00Z',
    createdAt: '2024-07-18T13:40:00Z',
    qualification: {
      q1Income: '$220K / year',
      q2Outcome: 'Scale done-with-you coaching to 200 members',
      q3Roadblock: 'Need more automated nurture + upsell flows',
      hasBudget: true
    },
    aiSummary:
      'Fast-moving founder with team of 4 setters. Already integrated with GoHighLevel and needs deeper Airtable automations.',
    aiSummaryHistory: [
      {
        timestamp: '2024-07-19T08:30:00Z',
        body: 'Ran AI-powered demo. Shared KPI dashboard recording.'
      }
    ],
    communication: [
      {
        channel: 'Email',
        subject: 'Upsell automation recap',
        preview: 'Attached is the Loom covering the automation rules...',
        timestamp: '2024-07-22T11:00:00Z',
        sentiment: 'positive'
      }
    ],
    aiScore: 93,
    conversionProbability: 0.9,
    noShowRisk: 0.06,
    location: 'New York, NY',
    revenuePotential: 24000
  },
  {
    id: 'LD-2047',
    name: 'Jules Ortega',
    email: 'jules@email.com',
    phone: '+1 (213) 555-4500',
    source: 'YouTube',
    status: 'No show',
    dateBooked: '2024-07-26T18:00:00Z',
    createdAt: '2024-07-23T16:30:00Z',
    qualification: {
      q1Income: '$80K / year',
      q2Outcome: 'Launch a premium mastermind for designers',
      q3Roadblock: 'No dedicated closer and limited proof assets',
      hasBudget: false
    },
    aiSummary:
      'High-creative energy but limited infrastructure. Suggested nurture -> warm-up -> book call workflow.',
    aiSummaryHistory: [
      {
        timestamp: '2024-07-24T12:00:00Z',
        body: 'Shared async calendar and nurture templates via Telegram.'
      }
    ],
    communication: [
      {
        channel: 'Email',
        subject: 'Missed session follow-up',
        preview: 'No worries on missing the call, here is the replay...',
        timestamp: '2024-07-26T20:00:00Z',
        sentiment: 'neutral'
      }
    ],
    aiScore: 58,
    conversionProbability: 0.32,
    noShowRisk: 0.44,
    location: 'Los Angeles, CA',
    revenuePotential: 7800
  },
  {
    id: 'LD-2048',
    name: 'Nina Patel',
    email: 'nina@email.com',
    phone: '+1 (512) 555-9912',
    source: 'Skool',
    status: "Can't buy right now",
    dateBooked: '2024-07-22T12:00:00Z',
    createdAt: '2024-07-19T15:15:00Z',
    qualification: {
      q1Income: '$55K / year',
      q2Outcome: 'Become the go-to conversion copywriter for SaaS',
      q3Roadblock: 'Not enough case studies + wants accountability',
      hasBudget: false
    },
    aiSummary:
      'Needs financing runway. Added to re-engagement automation and AI SMS nurture sequence.',
    aiSummaryHistory: [
      {
        timestamp: '2024-07-23T10:15:00Z',
        body: 'Sent financing options and success stories.'
      }
    ],
    communication: [
      {
        channel: 'SMS',
        subject: 'Check in',
        preview: 'Just checking in to see if the financing paths...',
        timestamp: '2024-07-28T10:00:00Z',
        sentiment: 'neutral'
      }
    ],
    aiScore: 46,
    conversionProbability: 0.24,
    noShowRisk: 0.18,
    location: 'Austin, TX',
    revenuePotential: 5200
  }
];

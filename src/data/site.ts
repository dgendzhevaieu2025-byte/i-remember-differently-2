/** Site-wide copy and media slots. Replace placeholders here. */
export const site = {
  title: 'I Remember Differently.',
  subtitle: 'Two people. One love story. Two different memories.',
  intro:
    'Two people can spend fifty years together and still disagree about the moment it all began. Memories change. Details disappear. Perspectives differ. But something keeps them connected.',
  centralQuestion: 'Is love something that finds us, or something we choose every day?',
  summaryMessage: 'They didn’t remember everything the same way. Yet they remembered a life together.',
  finalMessage:
    'Perhaps love is not about remembering everything the same way. Perhaps it is about choosing to remain connected, despite remembering differently.',
  about:
    'I Remember Differently is an interactive audiovisual storytelling project exploring love, memory, fate and human connection across generations. Through two perspectives on the same relationship, the project invites audiences to reflect on whether love is something we discover or something we continuously create.',
  creators: ['Aysha Daghistani', 'Dilyara Gendzheva', 'Giulia Iglesias', 'Leyla Karamehmet'],
  institution: 'IE University — Communication and Digital Media',

  beliefs: [
    { id: 'fate', label: 'Love is fate.' },
    { id: 'choice', label: 'Love is a choice.' },
    { id: 'both', label: 'Love is both.' },
    { id: 'unsure', label: 'I am still figuring it out.' },
  ],

  thenAndNow: {
    question: 'Has love changed, or just the way we find it?',
    then: ['Handwritten letters', 'Landline telephones', 'Neighbourhood encounters', 'Waiting for someone', 'Physical photographs'],
    now: ['Dating apps', 'Text messages', 'Social media', 'Video calls', 'Digital photographs'],
  },
};

export type BeliefId = (typeof site.beliefs)[number]['id'];

import { Phase, Module, Lesson, Question, Scenario, GlossaryTerm, MindsetRule } from '../types';

export const phases: Phase[] = [
  {
    id: 'p-1',
    title: 'Foundations & Framework',
    order: 1,
    moduleIds: ['m-1', 'm-2', 'm-3']
  },
  {
    id: 'p-2',
    title: 'Predictive & Agile Execution',
    order: 2,
    moduleIds: ['m-4', 'm-5']
  }
];

export const modules: Module[] = [
  {
    id: 'm-1',
    phaseId: 'p-1',
    title: 'Project Environment & PM Role',
    order: 1,
    relevance: 'both',
    lessonIds: ['l-1', 'l-2'],
    quizQuestionIds: ['q-1', 'q-2'],
    scenarioIds: ['s-1']
  },
  {
    id: 'm-2',
    phaseId: 'p-1',
    title: 'Integration Management',
    order: 2,
    relevance: 'both',
    lessonIds: ['l-3'],
    quizQuestionIds: ['q-3'],
    scenarioIds: ['s-2']
  },
  {
    id: 'm-4',
    phaseId: 'p-2',
    title: 'Agile Mindset & Practices',
    order: 3,
    relevance: 'both',
    lessonIds: ['l-4'],
    quizQuestionIds: ['q-4'],
    scenarioIds: ['s-3']
  }
];

export const lessons: Lesson[] = [
  {
    id: 'l-1',
    moduleId: 'm-1',
    title: 'Understanding Organizational Structures',
    order: 1,
    relevance: 'both',
    content: 'Organizational structures dictate the project manager’s power and authority. In a functional organization, PMs have little authority. In a project-oriented organization, PMs have high authority. Matrix structures exist in between.',
    mindsetRuleIds: ['mr-1'],
    glossaryTermIds: ['g-1'],
    courseMappings: [
      { id: 'cm-1', appEntityType: 'lesson', appEntityId: 'l-1', udemySection: 'Section 3: Project Environments', udemyVideoTitle: 'Organizational Structures' }
    ]
  },
  {
    id: 'l-4',
    moduleId: 'm-4',
    title: 'Servant Leadership',
    order: 1,
    relevance: 'both',
    content: 'Servant leadership is about shielding the team from interruptions, removing impediments, and communicating the vision. It shifts from command-and-control to facilitating team success.',
    mindsetRuleIds: ['mr-2'],
    glossaryTermIds: ['g-2'],
    courseMappings: []
  }
];

export const glossaryTerms: GlossaryTerm[] = [
  {
    id: 'g-1',
    term: 'Strong Matrix',
    definition: 'An organizational structure where the PM has moderate to high power and project resources are borrowed from functional units but report mainly to the PM.',
    relevance: 'both'
  },
  {
    id: 'g-2',
    term: 'Information Radiator',
    definition: 'A highly visible display of information, like a Kanban board, used to communicate project status to stakeholders.',
    relevance: 'both'
  }
];

export const mindsetRules: MindsetRule[] = [
  {
    id: 'mr-1',
    rule: 'Assess before reacting.',
    explanation: 'Never take immediate action without first assessing the impact or reviewing the plan. If a change is requested, evaluate it first.',
    relevance: 'pmp_exam'
  },
  {
    id: 'mr-2',
    rule: 'Never ask management to solve the problem.',
    explanation: 'As a PM, you are hired to solve problems. Do not escalate to the sponsor unless it is completely outside your authority.',
    relevance: 'both'
  }
];

export const questions: Question[] = [
  {
    id: 'q-1',
    moduleId: 'm-1',
    relevance: 'pmp_exam',
    difficulty: 'easy',
    text: 'What is the primary role of a project sponsor?',
    options: [
      { id: 'A', text: 'To manage daily team tasks', whyWrong: 'This is the PM or team lead\'s job.' },
      { id: 'B', text: 'To provide funding and champion the project.' },
      { id: 'C', text: 'To write the project management plan', whyWrong: 'The PM writes the plan.' },
      { id: 'D', text: 'To resolve minor team conflicts', whyWrong: 'The PM handles team conflict.' }
    ],
    correctOptionId: 'B',
    explanation: 'The sponsor champions the project and provides financial resources.'
  },
  {
    id: 'q-4',
    moduleId: 'm-4',
    relevance: 'both',
    difficulty: 'medium',
    text: 'What is the most effective way for a servant leader to handle a team block?',
    options: [
      { id: 'A', text: 'Tell the team how to solve it immediately.', whyWrong: 'This breaks empowerment.' },
      { id: 'B', text: 'Escalate to the functional manager.', whyWrong: 'PMs should attempt to solve it first.' },
      { id: 'C', text: 'Facilitate a discussion to help the team resolve it.' },
      { id: 'D', text: 'Remove the blocker personally without telling the team.', whyWrong: 'The team should be aware.' }
    ],
    correctOptionId: 'C',
    explanation: 'Servant leaders facilitate problem-solving and empower the team.'
  }
];

export const scenarios: Scenario[] = [
  {
    id: 's-1',
    moduleId: 'm-1',
    relevance: 'both',
    difficulty: 'hard',
    scenarioContext: 'You are managing a software upgrade. During execution, a key stakeholder realizes a major compliance requirement was left out of the scope.',
    text: 'What is the FIRST thing you should do?',
    options: [
      { id: 'A', text: 'Implement the requirement immediately to ensure compliance.', whyWrong: 'Never implement without formal change control.' },
      { id: 'B', text: 'Assess the impact of the new requirement on the schedule and budget.' },
      { id: 'C', text: 'Submit a change request to the Change Control Board (CCB).', whyWrong: 'You must assess the impact BEFORE submitting a change request.' },
      { id: 'D', text: 'Tell the stakeholder it cannot be added because scope is locked.', whyWrong: 'Scope can be changed through formal procedures.' }
    ],
    correctOptionId: 'B',
    explanation: 'Before submitting a change request or taking action, a PM must always assess the impact of the change.'
  },
  {
    id: 's-3',
    moduleId: 'm-4',
    relevance: 'both',
    difficulty: 'hard',
    scenarioContext: 'An agile team is consistently failing to deliver their committed sprint goals. Management wants to intervene.',
    text: 'What should the project manager do?',
    options: [
      { id: 'A', text: 'Work with the team during the retrospective to identify root causes and adjust velocity.' },
      { id: 'B', text: 'Extend the sprint duration so they can finish the work.', whyWrong: 'Sprints are timeboxed and should not be extended.' },
      { id: 'C', text: 'Assign tasks to individuals to ensure accountability.', whyWrong: 'Agile teams are self-organizing.' },
      { id: 'D', text: 'Have management talk to the underperforming team members.', whyWrong: 'Do not escalate to management unconditionally.' }
    ],
    correctOptionId: 'A',
    explanation: 'In Agile, the retrospective is the formal event designed to inspect and adapt processes. By analyzing the root causes of failure there, the team can adjust their capacity planning (velocity).'
  }
];

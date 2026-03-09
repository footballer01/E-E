import { Topic } from '../types';

export const lifeTopics: Topic[] = [
  {
    id: 'l1',
    title: 'Emotional Intelligence',
    icon: 'Heart',
    description: 'Understanding and managing your own emotions, and those of others.',
    subtopics: [
      { id: 'l1-1', title: 'Self-Awareness', description: 'Recognizing your emotional triggers and patterns.' },
      { id: 'l1-2', title: 'Self-Regulation', description: 'Managing impulsive feelings and behaviors.' },
      { id: 'l1-3', title: 'Motivation', description: 'Using emotions to achieve goals.' },
      { id: 'l1-4', title: 'Empathy', description: 'Understanding the emotional makeup of others.' },
      { id: 'l1-5', title: 'Social Skills', description: 'Managing relationships to move people in desired directions.' },
      { id: 'l1-6', title: 'Emotional Literacy', description: 'Naming and processing complex feelings.' },
      { id: 'l1-7', title: 'Resilience', description: 'Bouncing back from emotional setbacks.' },
      { id: 'l1-8', title: 'Active Listening', description: 'Hearing the emotion behind the words.' },
      { id: 'l1-9', title: 'Vulnerability', description: 'The courage to be open and authentic.' },
      { id: 'l1-10', title: 'Conflict Resolution', description: 'Navigating disagreements with emotional maturity.' }
    ]
  },
  {
    id: 'l2',
    title: 'Financial Literacy',
    icon: 'Wallet',
    description: 'The knowledge and skills to manage money effectively.',
    subtopics: [
      { id: 'l2-1', title: 'Budgeting', description: 'Creating a plan for your income and expenses.' },
      { id: 'l2-2', title: 'Saving Strategies', description: 'Building an emergency fund and long-term wealth.' },
      { id: 'l2-3', title: 'Understanding Debt', description: 'Managing credit cards, loans, and interest.' },
      { id: 'l2-4', title: 'Investing Basics', description: 'Growing your money through stocks, bonds, and assets.' },
      { id: 'l2-5', title: 'Tax Fundamentals', description: 'Knowing how taxes work and how to file.' },
      { id: 'l2-6', title: 'Insurance', description: 'Protecting yourself against financial risk.' },
      { id: 'l2-7', title: 'Retirement Planning', description: 'Preparing for financial independence in later life.' },
      { id: 'l2-8', title: 'Consumer Awareness', description: 'Making informed purchasing decisions.' },
      { id: 'l2-9', title: 'Net Worth Tracking', description: 'Measuring your financial progress over time.' },
      { id: 'l2-10', title: 'Estate Planning', description: 'Managing your legacy and assets for the future.' }
    ]
  },
  {
    id: 'l3',
    title: 'Critical Thinking',
    icon: 'Brain',
    description: 'Analyzing information objectively and making reasoned judgments.',
    subtopics: [
      { id: 'l3-1', title: 'Identifying Biases', description: 'Recognizing mental shortcuts that cloud judgment.' },
      { id: 'l3-2', title: 'Logical Fallacies', description: 'Spotting flaws in arguments and reasoning.' },
      { id: 'l3-3', title: 'Questioning Assumptions', description: 'Not taking things at face value.' },
      { id: 'l3-4', title: 'Evidence Evaluation', description: 'Distinguishing between fact, opinion, and misinformation.' },
      { id: 'l3-5', title: 'Problem Solving', description: 'Breaking down complex issues into manageable parts.' },
      { id: 'l3-6', title: 'Decision Making', description: 'Using frameworks to choose the best path forward.' },
      { id: 'l3-7', title: 'Information Literacy', description: 'Finding and vetting reliable sources.' },
      { id: 'l3-8', title: 'Open-Mindedness', description: 'Being willing to change your mind when presented with new data.' },
      { id: 'l3-9', title: 'Reflective Thinking', description: 'Analyzing your own thought processes.' },
      { id: 'l3-10', title: 'Creative Synthesis', description: 'Combining ideas to form new insights.' }
    ]
  },
  {
    id: 'l4',
    title: 'Physical Health & Wellness',
    icon: 'Activity',
    description: 'Maintaining your body for long-term vitality and performance.',
    subtopics: [
      { id: 'l4-1', title: 'Nutrition Basics', description: 'Fueling your body with the right nutrients.' },
      { id: 'l4-2', title: 'Exercise Consistency', description: 'Finding movement you enjoy and sticking to it.' },
      { id: 'l4-3', title: 'Sleep Hygiene', description: 'Optimizing rest for cognitive and physical recovery.' },
      { id: 'l4-4', title: 'Hydration', description: 'The importance of water for every bodily function.' },
      { id: 'l4-5', title: 'Stress Management', description: 'Techniques to lower cortisol and find calm.' },
      { id: 'l4-6', title: 'Preventative Care', description: 'Regular check-ups and early detection.' },
      { id: 'l4-7', title: 'Posture and Ergonomics', description: 'Protecting your spine and joints.' },
      { id: 'l4-8', title: 'Mind-Body Connection', description: 'How physical state impacts mental clarity.' },
      { id: 'l4-9', title: 'Substance Awareness', description: 'Understanding the impact of alcohol, caffeine, and more.' },
      { id: 'l4-10', title: 'Longevity Habits', description: 'Small daily actions that add years to your life.' }
    ]
  },
  {
    id: 'l5',
    title: 'Time Management',
    icon: 'Hourglass',
    description: 'The art of spending your most limited resource on what matters most.',
    subtopics: [
      { id: 'l5-1', title: 'Prioritization', description: 'Using the Eisenhower Matrix or similar tools.' },
      { id: 'l5-2', title: 'Deep Work', description: 'Cultivating intense focus on demanding tasks.' },
      { id: 'l5-3', title: 'Eliminating Distractions', description: 'Managing notifications and environments.' },
      { id: 'l5-4', title: 'Goal Setting', description: 'Using SMART goals to drive action.' },
      { id: 'l5-5', title: 'Saying No', description: 'Protecting your time from low-value requests.' },
      { id: 'l5-6', title: 'Batching Tasks', description: 'Grouping similar activities to save mental energy.' },
      { id: 'l5-7', title: 'Energy Management', description: 'Matching tasks to your natural rhythms.' },
      { id: 'l5-8', title: 'Review and Reflection', description: 'Regularly auditing how you spend your time.' },
      { id: 'l5-9', title: 'Delegation', description: 'Knowing when to ask for help or outsource.' },
      { id: 'l5-10', title: 'The Power of Routine', description: 'Using habits to automate success.' }
    ]
  },
  {
    id: 'l6',
    title: 'Interpersonal Relationships',
    icon: 'Users',
    description: 'Building and maintaining healthy, supportive connections.',
    subtopics: [
      { id: 'l6-1', title: 'Boundary Setting', description: 'Defining what is acceptable in your interactions.' },
      { id: 'l6-2', title: 'Effective Communication', description: 'Expressing needs and feelings clearly.' },
      { id: 'l6-3', title: 'Conflict Resolution', description: 'Repairing relationships after disagreements.' },
      { id: 'l6-4', title: 'Empathy and Compassion', description: 'Connecting with others\' experiences.' },
      { id: 'l6-5', title: 'Trust Building', description: 'Consistency and honesty over time.' },
      { id: 'l6-6', title: 'Active Listening', description: 'Giving your full presence to others.' },
      { id: 'l6-7', title: 'Forgiveness', description: 'Letting go of resentment for your own peace.' },
      { id: 'l6-8', title: 'Support Systems', description: 'Nurturing a network of reliable people.' },
      { id: 'l6-9', title: 'Vulnerability', description: 'Deepening connections through openness.' },
      { id: 'l6-10', title: 'Social Intelligence', description: 'Navigating complex social dynamics.' }
    ]
  },
  {
    id: 'l7',
    title: 'Self-Discipline',
    icon: 'Target',
    description: 'The ability to control impulses and stay focused on long-term goals.',
    subtopics: [
      { id: 'l7-1', title: 'Delayed Gratification', description: 'Resisting short-term rewards for long-term gain.' },
      { id: 'l7-2', title: 'Habit Formation', description: 'The science of building and breaking routines.' },
      { id: 'l7-3', title: 'Willpower Management', description: 'Treating self-control as a finite resource.' },
      { id: 'l7-4', title: 'Focus and Concentration', description: 'Training the mind to stay on task.' },
      { id: 'l7-5', title: 'Overcoming Procrastination', description: 'Strategies to start even when you don\'t feel like it.' },
      { id: 'l7-6', title: 'Consistency', description: 'Showing up every day, even in small ways.' },
      { id: 'l7-7', title: 'Accountability', description: 'Taking ownership of your actions and results.' },
      { id: 'l7-8', title: 'Resilience', description: 'Staying the course during difficult times.' },
      { id: 'l7-9', title: 'Mindfulness', description: 'Being present to catch impulsive urges.' },
      { id: 'l7-10', title: 'Goal Alignment', description: 'Ensuring daily actions match your values.' }
    ]
  },
  {
    id: 'l8',
    title: 'Mindfulness & Presence',
    icon: 'Sun',
    description: 'Living in the moment and cultivating inner peace.',
    subtopics: [
      { id: 'l8-1', title: 'Meditation Basics', description: 'Simple techniques to quiet the mind.' },
      { id: 'l8-2', title: 'Breathwork', description: 'Using the breath to regulate the nervous system.' },
      { id: 'l8-3', title: 'Gratitude Practice', description: 'Focusing on what is going well.' },
      { id: 'l8-4', title: 'Mindful Eating', description: 'Savoring food and listening to hunger cues.' },
      { id: 'l8-5', title: 'Digital Detox', description: 'Unplugging to reconnect with reality.' },
      { id: 'l8-6', title: 'Non-Judgment', description: 'Observing thoughts without labeling them.' },
      { id: 'l8-7', title: 'Body Scanning', description: 'Checking in with physical sensations.' },
      { id: 'l8-8', title: 'Walking Meditation', description: 'Finding presence in movement.' },
      { id: 'l8-9', title: 'Acceptance', description: 'Embracing things as they are, not as you want them to be.' },
      { id: 'l8-10', title: 'Daily Presence', description: 'Integrating mindfulness into routine chores.' }
    ]
  },
  {
    id: 'l9',
    title: 'Continuous Learning',
    icon: 'BookOpen',
    description: 'The commitment to lifelong growth and curiosity.',
    subtopics: [
      { id: 'l9-1', title: 'Reading Habits', description: 'Consuming diverse ideas through books.' },
      { id: 'l9-2', title: 'Skill Acquisition', description: 'The process of learning new abilities quickly.' },
      { id: 'l9-3', title: 'Curiosity', description: 'Asking "why" and "how" about the world.' },
      { id: 'l9-4', title: 'Metacognition', description: 'Learning how to learn more effectively.' },
      { id: 'l9-5', title: 'Online Resources', description: 'Leveraging courses, podcasts, and videos.' },
      { id: 'l9-6', title: 'Mentorship', description: 'Learning from those further ahead.' },
      { id: 'l9-7', title: 'Teaching Others', description: 'Solidifying knowledge by explaining it.' },
      { id: 'l9-8', title: 'Experimentation', description: 'Learning through trial and error.' },
      { id: 'l9-9', title: 'Critical Consumption', description: 'Evaluating the quality of what you learn.' },
      { id: 'l9-10', title: 'Intellectual Humility', description: 'Admitting what you don\'t know.' }
    ]
  },
  {
    id: 'l10',
    title: 'Values & Ethics',
    icon: 'Shield',
    description: 'Defining your core principles and living by them.',
    subtopics: [
      { id: 'l10-1', title: 'Identifying Core Values', description: 'Determining what truly matters to you.' },
      { id: 'l10-2', title: 'Integrity', description: 'Doing the right thing when no one is looking.' },
      { id: 'l10-3', title: 'Moral Reasoning', description: 'Navigating complex ethical dilemmas.' },
      { id: 'l10-4', title: 'Authenticity', description: 'Living in alignment with your true self.' },
      { id: 'l10-5', title: 'Social Responsibility', description: 'Your role in contributing to the greater good.' },
      { id: 'l10-6', title: 'Compassion', description: 'Acting to alleviate the suffering of others.' },
      { id: 'l10-7', title: 'Justice and Fairness', description: 'Treating all people with dignity and equity.' },
      { id: 'l10-8', title: 'Honesty', description: 'The foundation of all healthy character.' },
      { id: 'l10-9', title: 'Courage', description: 'Acting on your values despite fear.' },
      { id: 'l10-10', title: 'Legacy', description: 'Thinking about the impact you leave behind.' }
    ]
  },
  {
    id: 'l11',
    title: 'Adaptability & Change',
    icon: 'RefreshCw',
    description: 'Thriving in an ever-shifting world.',
    subtopics: [
      { id: 'l11-1', title: 'Growth Mindset', description: 'Believing that abilities can be developed.' },
      { id: 'l11-2', title: 'Embracing Uncertainty', description: 'Finding comfort in the unknown.' },
      { id: 'l11-3', title: 'Resilience', description: 'Recovering from change-induced stress.' },
      { id: 'l11-4', title: 'Flexibility', description: 'Adjusting plans when circumstances shift.' },
      { id: 'l11-5', title: 'Unlearning', description: 'Letting go of outdated beliefs or habits.' },
      { id: 'l11-6', title: 'Pivoting', description: 'Changing direction when a path is blocked.' },
      { id: 'l11-7', title: 'Curiosity in Change', description: 'Looking for opportunities in new situations.' },
      { id: 'l11-8', title: 'Emotional Agility', description: 'Navigating the feelings that come with change.' },
      { id: 'l11-9', title: 'Proactive Adaptation', description: 'Anticipating and preparing for shifts.' },
      { id: 'l11-10', title: 'Learning from Failure', description: 'Seeing setbacks as data for the next attempt.' }
    ]
  },
  {
    id: 'l12',
    title: 'Communication Skills',
    icon: 'MessageCircle',
    description: 'The bridge between your inner world and others.',
    subtopics: [
      { id: 'l12-1', title: 'Assertiveness', description: 'Expressing needs without aggression or passivity.' },
      { id: 'l12-2', title: 'Active Listening', description: 'Validating others through deep attention.' },
      { id: 'l12-3', title: 'Non-Verbal Cues', description: 'Understanding body language and tone.' },
      { id: 'l12-4', title: 'Clarity and Brevity', description: 'Communicating effectively with fewer words.' },
      { id: 'l12-5', title: 'Public Speaking', description: 'Sharing ideas confidently with groups.' },
      { id: 'l12-6', title: 'Written Communication', description: 'Crafting clear and professional messages.' },
      { id: 'l12-7', title: 'Difficult Conversations', description: 'Navigating tension with grace.' },
      { id: 'l12-8', title: 'Storytelling', description: 'Using narrative to connect and inspire.' },
      { id: 'l12-9', title: 'Feedback Loops', description: 'Giving and receiving critiques constructively.' },
      { id: 'l12-10', title: 'Intercultural Fluency', description: 'Communicating across diverse backgrounds.' }
    ]
  },
  {
    id: 'l13',
    title: 'Problem Solving',
    icon: 'Puzzle',
    description: 'Finding effective solutions to life\'s challenges.',
    subtopics: [
      { id: 'l13-1', title: 'Root Cause Analysis', description: 'Identifying the actual source of a problem.' },
      { id: 'l13-2', title: 'Brainstorming', description: 'Generating diverse ideas without judgment.' },
      { id: 'l13-3', title: 'Decision Frameworks', description: 'Using logic to choose the best option.' },
      { id: 'l13-4', title: 'Creative Thinking', description: 'Looking at problems from new angles.' },
      { id: 'l13-5', title: 'Resourcefulness', description: 'Making the most of what you have.' },
      { id: 'l13-6', title: 'Collaboration', description: 'Solving problems with others.' },
      { id: 'l13-7', title: 'Risk Assessment', description: 'Evaluating potential downsides of solutions.' },
      { id: 'l13-8', title: 'Implementation', description: 'Turning a solution into a concrete plan.' },
      { id: 'l13-9', title: 'Iterative Testing', description: 'Refining solutions based on results.' },
      { id: 'l13-10', title: 'Staying Calm', description: 'Maintaining clarity under pressure.' }
    ]
  },
  {
    id: 'l14',
    title: 'Self-Care & Boundaries',
    icon: 'HeartPulse',
    description: 'Protecting your energy and well-being.',
    subtopics: [
      { id: 'l14-1', title: 'Physical Self-Care', description: 'Rest, nutrition, and movement.' },
      { id: 'l14-2', title: 'Emotional Self-Care', description: 'Processing feelings and seeking support.' },
      { id: 'l14-3', title: 'Mental Self-Care', description: 'Stimulating the mind and reducing clutter.' },
      { id: 'l14-4', title: 'Setting Limits', description: 'Saying no to protect your capacity.' },
      { id: 'l14-5', title: 'Solitude', description: 'Finding peace in your own company.' },
      { id: 'l14-6', title: 'Hobbies and Joy', description: 'Engaging in activities purely for fun.' },
      { id: 'l14-7', title: 'Asking for Help', description: 'Recognizing when you can\'t do it alone.' },
      { id: 'l14-8', title: 'Digital Boundaries', description: 'Managing screen time and social media.' },
      { id: 'l14-9', title: 'Environment Design', description: 'Creating a space that supports your health.' },
      { id: 'l14-10', title: 'Self-Compassion', description: 'Being kind to yourself during struggles.' }
    ]
  },
  {
    id: 'l15',
    title: 'Leadership & Influence',
    icon: 'Crown',
    description: 'Guiding yourself and others toward a better future.',
    subtopics: [
      { id: 'l15-1', title: 'Self-Leadership', description: 'Mastering your own life before leading others.' },
      { id: 'l15-2', title: 'Vision Setting', description: 'Defining a clear and inspiring direction.' },
      { id: 'l15-3', title: 'Empowerment', description: 'Helping others find their own strength.' },
      { id: 'l15-4', title: 'Integrity', description: 'Leading with honesty and consistency.' },
      { id: 'l15-5', title: 'Influence without Authority', description: 'Moving people through trust and logic.' },
      { id: 'l15-6', title: 'Decision Making', description: 'Taking responsibility for group outcomes.' },
      { id: 'l15-7', title: 'Mentorship', description: 'Developing the next generation of leaders.' },
      { id: 'l15-8', title: 'Strategic Thinking', description: 'Looking at the big picture and long-term impact.' },
      { id: 'l15-9', title: 'Servant Leadership', description: 'Prioritizing the needs of the team.' },
      { id: 'l15-10', title: 'Ethical Influence', description: 'Using power for the greater good.' }
    ]
  },
  {
    id: 'l16',
    title: 'Career Development',
    icon: 'Briefcase',
    description: 'Navigating your professional path with purpose.',
    subtopics: [
      { id: 'l16-1', title: 'Career Mapping', description: 'Planning your long-term professional trajectory.' },
      { id: 'l16-2', title: 'Skill Inventory', description: 'Regularly auditing and updating your abilities.' },
      { id: 'l16-3', title: 'Networking', description: 'Building genuine professional relationships.' },
      { id: 'l16-4', title: 'Personal Branding', description: 'Defining how you are perceived in the market.' },
      { id: 'l16-5', title: 'Interview Skills', description: 'Mastering the art of professional storytelling.' },
      { id: 'l16-6', title: 'Negotiation', description: 'Advocating for your value in salary and roles.' },
      { id: 'l16-7', title: 'Work-Life Integration', description: 'Finding a sustainable pace for your career.' },
      { id: 'l16-8', title: 'Continuous Growth', description: 'Seeking out challenges that foster development.' },
      { id: 'l16-9', title: 'Mentorship', description: 'Finding guides and becoming one for others.' },
      { id: 'l16-10', title: 'Resilience in Career', description: 'Navigating layoffs, pivots, and setbacks.' }
    ]
  },
  {
    id: 'l17',
    title: 'Creativity & Expression',
    icon: 'Palette',
    description: 'Unlocking your unique voice and perspective.',
    subtopics: [
      { id: 'l17-1', title: 'Creative Confidence', description: 'Believing in your ability to generate new ideas.' },
      { id: 'l17-2', title: 'Finding Your Medium', description: 'Exploring different ways to express yourself.' },
      { id: 'l17-3', title: 'Overcoming Blocks', description: 'Techniques to move past creative stagnation.' },
      { id: 'l17-4', title: 'Playfulness', description: 'Approaching life and work with a sense of fun.' },
      { id: 'l17-5', title: 'Observation Skills', description: 'Noticing the details that others miss.' },
      { id: 'l17-6', title: 'Divergent Thinking', description: 'Generating many possible solutions to a problem.' },
      { id: 'l17-7', title: 'Sharing Your Work', description: 'The courage to put your creations into the world.' },
      { id: 'l17-8', title: 'Creative Discipline', description: 'The routine behind the inspiration.' },
      { id: 'l17-9', title: 'Inspiration Sources', description: 'Curating a diverse range of creative inputs.' },
      { id: 'l17-10', title: 'Collaborative Creativity', description: 'Building on the ideas of others.' }
    ]
  },
  {
    id: 'l18',
    title: 'Civic Engagement',
    icon: 'Flag',
    description: 'Your role and responsibility in your community.',
    subtopics: [
      { id: 'l18-1', title: 'Understanding Systems', description: 'How local and global governance works.' },
      { id: 'l18-2', title: 'Volunteering', description: 'Giving your time to causes you believe in.' },
      { id: 'l18-3', title: 'Informed Voting', description: 'Researching candidates and issues thoroughly.' },
      { id: 'l18-4', title: 'Community Building', description: 'Connecting with neighbors and local groups.' },
      { id: 'l18-5', title: 'Advocacy', description: 'Speaking up for those who are marginalized.' },
      { id: 'l18-6', title: 'Philanthropy', description: 'Strategic giving to impactful organizations.' },
      { id: 'l18-7', title: 'Environmental Action', description: 'Protecting local ecosystems and resources.' },
      { id: 'l18-8', title: 'Dialogue across Difference', description: 'Engaging respectfully with varied viewpoints.' },
      { id: 'l18-9', title: 'Media Literacy', description: 'Evaluating news and information critically.' },
      { id: 'l18-10', title: 'Global Citizenship', description: 'Understanding your impact on the wider world.' }
    ]
  },
  {
    id: 'l19',
    title: 'Mental Health Awareness',
    icon: 'Smile',
    description: 'Prioritizing psychological well-being and support.',
    subtopics: [
      { id: 'l19-1', title: 'Recognizing Signs', description: 'Understanding when you or others need help.' },
      { id: 'l19-2', title: 'Destigmatization', description: 'Talking openly about mental health challenges.' },
      { id: 'l19-3', title: 'Seeking Professional Help', description: 'Knowing how to find therapists or counselors.' },
      { id: 'l19-4', title: 'Coping Mechanisms', description: 'Healthy ways to manage stress and anxiety.' },
      { id: 'l19-5', title: 'Emotional Regulation', description: 'Techniques to stay grounded during intensity.' },
      { id: 'l19-6', title: 'Sleep and Mental Health', description: 'The critical link between rest and mood.' },
      { id: 'l19-7', title: 'Social Connection', description: 'The role of community in mental well-being.' },
      { id: 'l19-8', title: 'Self-Compassion', description: 'Treating yourself with kindness during struggles.' },
      { id: 'l19-9', title: 'Mindfulness', description: 'Using presence to manage intrusive thoughts.' },
      { id: 'l19-10', title: 'Crisis Resources', description: 'Knowing where to turn in an emergency.' }
    ]
  },
  {
    id: 'l20',
    title: 'Home & Environment',
    icon: 'Home',
    description: 'Creating a space that supports your best life.',
    subtopics: [
      { id: 'l20-1', title: 'Decluttering', description: 'Removing physical items that no longer serve you.' },
      { id: 'l20-2', title: 'Organization', description: 'Creating systems that make life easier.' },
      { id: 'l20-3', title: 'Sustainable Living', description: 'Reducing waste and energy use at home.' },
      { id: 'l20-4', title: 'Home Maintenance', description: 'The basics of keeping your space safe and functional.' },
      { id: 'l20-5', title: 'Creating Sanctuary', description: 'Designing a space for rest and recovery.' },
      { id: 'l20-6', title: 'Financial Management of Home', description: 'Rent, mortgages, and utility budgeting.' },
      { id: 'l20-7', title: 'Cooking and Nutrition', description: 'Preparing healthy meals at home.' },
      { id: 'l20-8', title: 'Digital Environment', description: 'Organizing files and reducing digital clutter.' },
      { id: 'l20-9', title: 'Community Connection', description: 'Building relationships with neighbors.' },
      { id: 'l20-10', title: 'Safety at Home', description: 'Fire safety, security, and emergency prep.' }
    ]
  },
  {
    id: 'l21',
    title: 'Travel & Exploration',
    icon: 'Compass',
    description: 'Expanding your horizons through new experiences.',
    subtopics: [
      { id: 'l21-1', title: 'Cultural Sensitivity', description: 'Respecting local norms and traditions.' },
      { id: 'l21-2', title: 'Sustainable Travel', description: 'Minimizing your impact on the places you visit.' },
      { id: 'l21-3', title: 'Budgeting for Travel', description: 'Planning and saving for new adventures.' },
      { id: 'l21-4', title: 'Safety Abroad', description: 'Staying secure and informed while traveling.' },
      { id: 'l21-5', title: 'Language Basics', description: 'Learning key phrases to connect with locals.' },
      { id: 'l21-6', title: 'Solo Travel', description: 'The growth that comes from exploring alone.' },
      { id: 'l21-7', title: 'Local Immersion', description: 'Going beyond the tourist path.' },
      { id: 'l21-8', title: 'Travel Logistics', description: 'Mastering the art of planning and packing.' },
      { id: 'l21-9', title: 'Digital Nomadism', description: 'Balancing work and travel ethically.' },
      { id: 'l21-10', title: 'Reflection on Travel', description: 'Integrating what you learned into daily life.' }
    ]
  },
  {
    id: 'l22',
    title: 'Legacy & Contribution',
    icon: 'Award',
    description: 'Thinking about the long-term impact of your life.',
    subtopics: [
      { id: 'l22-1', title: 'Defining Your Legacy', description: 'What do you want to be remembered for?' },
      { id: 'l22-2', title: 'Mentorship', description: 'Passing on your knowledge to others.' },
      { id: 'l22-3', title: 'Philanthropy', description: 'Strategic giving for long-term change.' },
      { id: 'l22-4', title: 'Creative Output', description: 'Leaving behind work that inspires or helps.' },
      { id: 'l22-5', title: 'Building Institutions', description: 'Creating things that outlast you.' },
      { id: 'l22-6', title: 'Ethical Living', description: 'The daily impact of your choices on the future.' },
      { id: 'l22-7', title: 'Family and Relationships', description: 'The legacy of love and support you leave.' },
      { id: 'l22-8', title: 'Environmental Stewardship', description: 'Leaving the planet better than you found it.' },
      { id: 'l22-9', title: 'Civic Contribution', description: 'Your impact on the systems of society.' },
      { id: 'l22-10', title: 'Living Your Values', description: 'The most powerful legacy is a life well-lived.' }
    ]
  },
  {
    id: 'l23',
    title: 'Critical Media Literacy',
    icon: 'Tv',
    description: 'Navigating the modern information landscape.',
    subtopics: [
      { id: 'l23-1', title: 'Identifying Misinformation', description: 'Spotting fake news and propaganda.' },
      { id: 'l23-2', title: 'Algorithm Awareness', description: 'Understanding how feeds are curated.' },
      { id: 'l23-3', title: 'Source Vetting', description: 'Checking the credibility of information providers.' },
      { id: 'l23-4', title: 'Confirmation Bias', description: 'Recognizing when you only seek info that agrees with you.' },
      { id: 'l23-5', title: 'Data Privacy', description: 'Protecting your info from tracking and harvesting.' },
      { id: 'l23-6', title: 'Digital Well-being', description: 'Managing the psychological impact of media.' },
      { id: 'l23-7', title: 'The Attention Economy', description: 'Understanding how platforms compete for your time.' },
      { id: 'l23-8', title: 'Ethical Consumption', description: 'Supporting media that aligns with your values.' },
      { id: 'l23-9', title: 'Fact-Checking Tools', description: 'Using resources to verify claims.' },
      { id: 'l23-10', title: 'Constructive Dialogue', description: 'Engaging in online discussions respectfully.' }
    ]
  },
  {
    id: 'l24',
    title: 'Conflict Resolution',
    icon: 'ShieldAlert',
    description: 'Navigating disagreements with maturity and grace.',
    subtopics: [
      { id: 'l24-1', title: 'Active Listening', description: 'Truly hearing the other person\'s perspective.' },
      { id: 'l24-2', title: 'I-Statements', description: 'Expressing feelings without blaming.' },
      { id: 'l24-3', title: 'De-escalation', description: 'Techniques to lower the emotional temperature.' },
      { id: 'l24-4', title: 'Finding Common Ground', description: 'Identifying shared goals or values.' },
      { id: 'l24-5', title: 'Compromise', description: 'Finding a middle path that works for everyone.' },
      { id: 'l24-6', title: 'Forgiveness', description: 'Letting go of the need for retribution.' },
      { id: 'l24-7', title: 'Boundary Setting', description: 'Knowing when to step away from a conflict.' },
      { id: 'l24-8', title: 'Mediation', description: 'Knowing when to involve a neutral third party.' },
      { id: 'l24-9', title: 'Repairing Trust', description: 'The slow process of rebuilding after a breach.' },
      { id: 'l24-10', title: 'Learning from Conflict', description: 'Using disagreements as a catalyst for growth.' }
    ]
  },
  {
    id: 'l25',
    title: 'Spiritual & Philosophical Growth',
    icon: 'Moon',
    description: 'Exploring the deeper meaning and purpose of life.',
    subtopics: [
      { id: 'l25-1', title: 'Defining Purpose', description: 'Finding your "why" in the world.' },
      { id: 'l25-2', title: 'Exploring Philosophy', description: 'Learning from the great thinkers of history.' },
      { id: 'l25-3', title: 'Contemplative Practices', description: 'Meditation, prayer, or deep reflection.' },
      { id: 'l25-4', title: 'Connection to Nature', description: 'Finding awe and perspective in the natural world.' },
      { id: 'l25-5', title: 'Living with Awe', description: 'Cultivating a sense of wonder in daily life.' },
      { id: 'l25-6', title: 'Ethical Living', description: 'Aligning your actions with your deepest beliefs.' },
      { id: 'l25-7', title: 'Community and Ritual', description: 'Finding meaning in shared practices.' },
      { id: 'l25-8', title: 'Acceptance of Mortality', description: 'Finding peace in the finite nature of life.' },
      { id: 'l25-9', title: 'Inner Peace', description: 'Cultivating a calm center amidst chaos.' },
      { id: 'l25-10', title: 'Transcendence', description: 'Connecting to something larger than yourself.' }
    ]
  }
];



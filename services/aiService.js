// AI 服务 - 提供英语学习相关的智能功能
class AIService {
  // 英语对话回复模板
  static englishResponses = [
    { pattern: /hello|hi|hey/i, responses: ['Hello! How are you today?', 'Hi there! Nice to talk with you!', 'Hey! How\'s your English learning going?'] },
    { pattern: /how are you/i, responses: ['I\'m doing great, thanks for asking! How about you?', 'Very well, thank you! And you?'] },
    { pattern: /thank|thanks/i, responses: ['You\'re welcome! Keep practicing!', 'No problem! Anytime!', 'My pleasure!'] },
    { pattern: /help/i, responses: ['Of course! What do you need help with?', 'Sure! I\'m here to help you practice English!'] },
    { pattern: /teach|learn|study/i, responses: ['Great! What would you like to learn today?', 'Excellent! What topic are you interested in?'] },
    { pattern: /word|vocabulary/i, responses: ['Great choice! Which word would you like to know about?', 'Vocabulary building is key! What word should we explore?'] },
    { pattern: /grammar/i, responses: ['Grammar is important! What grammar point confuses you?', 'Let\'s work on grammar together! What\'s your question?'] },
    { pattern: /pronounce|pronunciation/i, responses: ['Pronunciation is crucial! Which word would you like to practice saying?', 'Good question! Let\'s work on your pronunciation together!'] },
    { pattern: /translate|translation/i, responses: ['Sure! What would you like to translate?', 'I can help with that! What text do you need translated?'] },
    { pattern: /good|great|excellent|wonderful/i, responses: ['That\'s wonderful to hear! Keep up the good work!', 'Excellent! You\'re making great progress!'] },
    { pattern: /difficult|hard|harder/i, responses: ['Don\'t worry! Learning takes time, and you\'re doing great!', 'That\'s normal! Let\'s take it step by step together.'] },
    { pattern: /bye|goodbye|see you/i, responses: ['Goodbye! Keep practicing!', 'See you later! Happy learning!', 'Bye for now!'] },
  ];

  // 默认通用回复
  static defaultResponses = [
    'Interesting! Can you tell me more about that?',
    'That\'s a great topic! Let\'s discuss it in English.',
    'I see! What else would you like to talk about?',
    'Great! Let\'s practice English together!',
    'That sounds good! Tell me more in English.',
    'Perfect! I\'m here to help you with your English.',
    'Thank you for sharing! What else should we talk about?',
    'Excellent! How can I help you improve your English today?',
    'That\'s wonderful! You\'re doing great in your English practice!',
    'Nice! Let\'s continue our English conversation.',
  ];

  // 口语评分评语库
  static scoreComments = {
    90: ['Excellent pronunciation!', 'Perfect!', 'Outstanding!', 'Impressive!'],
    80: ['Very good!', 'Great job!', 'Well done!', 'Nice work!'],
    70: ['Good effort!', 'Not bad!', 'Keep practicing!', 'You\'re getting better!'],
    60: ['Keep trying!', 'Room for improvement!', 'Practice makes perfect!'],
    50: ['Let\'s work on this together!', 'Don\'t give up!', 'You can do better!'],
  };

  // 常见单词解释（扩展版）
  static wordDefinitions = {
    // Greetings & Basic
    'hello': { definition: 'A greeting used when meeting someone', example: 'Hello, how are you today?', synonyms: ['hi', 'hey', 'greetings'] },
    'goodbye': { definition: 'A phrase used when leaving', example: 'Goodbye, see you tomorrow!', synonyms: ['bye', 'farewell', 'see you'] },
    'morning': { definition: 'The early part of the day', example: 'Good morning!', synonyms: ['dawn', 'daybreak'] },
    'night': { definition: 'The dark part of each day', example: 'Good night!', synonyms: ['evening', 'darkness'] },
    
    // Common Adjectives
    'beautiful': { definition: 'Pleasing to the senses or mind aesthetically', example: 'The sunset is very beautiful.', synonyms: ['gorgeous', 'lovely', 'pretty'] },
    'important': { definition: 'Of great significance or value', example: 'Learning English is important for your career.', synonyms: ['significant', 'crucial', 'vital'] },
    'different': { definition: 'Not the same as another or each other', example: 'This word has a different meaning.', synonyms: ['distinct', 'unlike', 'separate'] },
    'happy': { definition: 'Feeling or showing pleasure or contentment', example: 'She looks very happy today.', synonyms: ['joyful', 'glad', 'pleased'] },
    'sad': { definition: 'Feeling or showing sorrow; unhappy', example: 'He looks sad today.', synonyms: ['unhappy', 'sorrowful', 'upset'] },
    'good': { definition: 'To be desired or approved of; satisfactory', example: 'This is a good book.', synonyms: ['great', 'excellent', 'fine'] },
    'bad': { definition: 'Of a poor quality; not as expected', example: 'This is bad weather.', synonyms: ['poor', 'terrible', 'awful'] },
    'big': { definition: 'Of considerable size, large', example: 'She has a big family.', synonyms: ['large', 'huge', 'enormous'] },
    'small': { definition: 'Of a size that is less than normal', example: 'This is a small room.', synonyms: ['tiny', 'little', 'miniature'] },
    'new': { definition: 'Not existing before; made recently', example: 'This is a new idea.', synonyms: ['recent', 'fresh', 'modern'] },
    'old': { definition: 'Having lived for a long time; not young', example: 'He is an old man.', synonyms: ['elderly', 'aged', 'ancient'] },
    'fast': { definition: 'Moving at high speed', example: 'The car is very fast.', synonyms: ['quick', 'rapid', 'swift'] },
    'slow': { definition: 'Moving at a low speed', example: 'The train is slow.', synonyms: ['gradual', 'leisurely'] },
    'easy': { definition: 'Achieved without great effort', example: 'This task is easy.', synonyms: ['simple', 'effortless', 'straightforward'] },
    'difficult': { definition: 'Needing much effort or skill', example: 'This problem is difficult.', synonyms: ['hard', 'challenging', 'tough'] },
    'bright': { definition: 'Emitting or reflecting much light', example: 'The sun is very bright.', synonyms: ['shining', 'brilliant', 'luminous'] },
    'dark': { definition: 'With little or no light', example: 'The room is very dark.', synonyms: ['dim', 'shadowy', 'black'] },
    'hot': { definition: 'Having a high temperature', example: 'The coffee is hot.', synonyms: ['warm', 'boiling', 'heated'] },
    'cold': { definition: 'Of a low temperature', example: 'The water is cold.', synonyms: ['cool', 'chilly', 'freezing'] },
    'rich': { definition: 'Having a great deal of money or assets', example: 'He is a rich businessman.', synonyms: ['wealthy', 'affluent', 'prosperous'] },
    'poor': { definition: 'Lacking sufficient money', example: 'Many poor people need help.', synonyms: ['impoverished', 'needy', 'destitute'] },
    'young': { definition: 'Having lived for only a short time', example: 'She is a young girl.', synonyms: ['juvenile', 'youthful', 'little'] },
    'strong': { definition: 'Having the power to move heavy things', example: 'He is a strong man.', synonyms: ['powerful', 'muscular', 'sturdy'] },
    'weak': { definition: 'Lacking physical strength', example: 'She feels weak today.', synonyms: ['frail', 'feeble', 'delicate'] },
    'healthy': { definition: 'In good health', example: 'Eating vegetables keeps you healthy.', synonyms: ['well', 'fit', 'robust'] },
    'busy': { definition: 'Having a lot to do', example: 'I am busy with work.', synonyms: ['occupied', 'engaged', 'hectic'] },
    'free': { definition: 'Not under the control of another', example: 'I have some free time.', synonyms: ['available', 'unoccupied', 'libre'] },
    'safe': { definition: 'Protected from danger or risk', example: 'This is a safe place.', synonyms: ['secure', 'protected', 'harmless'] },
    'dangerous': { definition: 'Able to cause harm or injury', example: 'This road is dangerous.', synonyms: ['risky', 'hazardous', 'unsafe'] },
    'clean': { definition: 'Free from dirt, marks, or mess', example: 'The room is very clean.', synonyms: ['tidy', 'neat', 'spotless'] },
    'dirty': { definition: 'Covered or marked with dirt', example: 'My shoes are dirty.', synonyms: ['soiled', 'grimy', 'unclean'] },
    'quiet': { definition: 'Making little or no noise', example: 'Please be quiet in the library.', synonyms: ['silent', 'peaceful', 'still'] },
    'noisy': { definition: 'Making a lot of noise', example: 'The street is very noisy.', synonyms: ['loud', 'boisterous', 'raucous'] },
    'tired': { definition: 'In need of sleep or rest', example: 'I am very tired today.', synonyms: ['exhausted', 'weary', 'sleepy'] },
    'excited': { definition: 'Very enthusiastic and eager', example: 'I am excited about the trip.', synonyms: ['thrilled', 'enthusiastic', 'eager'] },
    'nervous': { definition: 'Anxious or worried', example: 'I am nervous about the exam.', synonyms: ['anxious', 'worried', 'tense'] },
    'proud': { definition: 'Feeling deep pleasure from achievements', example: 'I am proud of my work.', synonyms: ['pleased', 'satisfied', 'gratified'] },
    'angry': { definition: 'Feeling or showing strong annoyance', example: 'He is angry about the news.', synonyms: ['mad', 'upset', 'furious'] },
    'hungry': { definition: 'Feeling a need to eat', example: 'I am very hungry.', synonyms: ['starving', 'famished'] },
    'thirsty': { definition: 'Feeling a need to drink', example: 'I am thirsty after running.', synonyms: ['dry', 'parched'] },
    
    // Common Verbs
    'understand': { definition: 'Perceive the meaning of something', example: 'I don\'t understand this word.', synonyms: ['comprehend', 'grasp', 'see'] },
    'practice': { definition: 'Repeated exercise in or performance of an activity', example: 'You need to practice every day.', synonyms: ['drill', 'exercise', 'train'] },
    'learn': { definition: 'Gain knowledge or skill by experience', example: 'We learn something new every day.', synonyms: ['study', 'acquire', 'master'] },
    'explain': { definition: 'Make clear by describing in more detail', example: 'Can you explain this to me?', synonyms: ['clarify', 'illustrate', 'elaborate'] },
    'improve': { definition: 'Make or become better', example: 'I want to improve my English.', synonyms: ['enhance', 'progress', 'advance'] },
    'remember': { definition: 'Keep in one\'s memory', example: 'I can\'t remember this word.', synonyms: ['recall', 'recollect', 'retain'] },
    'speak': { definition: 'Say words to express thoughts', example: 'Can you speak English?', synonyms: ['talk', 'say', 'communicate'] },
    'listen': { definition: 'Give attention to a sound', example: 'Please listen carefully.', synonyms: ['hear', 'attend', 'observe'] },
    'read': { definition: 'Look at and comprehend written words', example: 'I like to read books.', synonyms: ['study', 'scan', 'peruse'] },
    'write': { definition: 'Mark letters, words on a surface', example: 'I need to write a letter.', synonyms: ['compose', 'pen', 'draft'] },
    'think': { definition: 'Use one\'s mind to consider', example: 'Let me think about it.', synonyms: ['consider', 'believe', 'suppose'] },
    'know': { definition: 'Be aware of through observation', example: 'I know the answer.', synonyms: ['understand', 'realize', 'recognize'] },
    'want': { definition: 'Have a desire to possess', example: 'I want to learn English.', synonyms: ['desire', 'wish', 'need'] },
    'need': { definition: 'Require something essential', example: 'I need your help.', synonyms: ['require', 'want', 'must'] },
    'like': { definition: 'Find agreeable or enjoyable', example: 'I like English very much.', synonyms: ['enjoy', 'love', 'prefer'] },
    'love': { definition: 'Feel deep affection for', example: 'I love learning languages.', synonyms: ['adore', 'cherish', 'appreciate'] },
    'help': { definition: 'Make it easier for someone to do something', example: 'Can you help me?', synonyms: ['assist', 'support', 'aid'] },
    'start': { definition: 'Begin to do something', example: 'Let\'s start the lesson.', synonyms: ['begin', 'commence', 'initiate'] },
    'stop': { definition: 'Cease moving or operating', example: 'Please stop talking.', synonyms: ['cease', 'halt', 'end'] },
    'play': { definition: 'Engage in games or recreation', example: 'Children like to play.', synonyms: ['game', 'sport', 'have fun'] },
    'work': { definition: 'Be engaged in physical or mental activity', example: 'I work every day.', synonyms: ['labor', 'function', 'operate'] },
    'live': { definition: 'Reside in a place', example: 'I live in Beijing.', synonyms: ['reside', 'dwell', 'stay'] },
    'believe': { definition: 'Accept something as true', example: 'I believe in myself.', synonyms: ['trust', 'think', 'suppose'] },
    'meet': { definition: 'Come together with by chance or arrangement', example: 'Nice to meet you.', synonyms: ['encounter', 'gather', 'see'] },
    'bring': { definition: 'Carry or lead to a place', example: 'Please bring your book.', synonyms: ['carry', 'fetch', 'deliver'] },
    'happen': { definition: 'Take place; occur', example: 'What happened?', synonyms: ['occur', 'take place', 'develop'] },
    'change': { definition: 'Make or become different', example: 'Things change over time.', synonyms: ['alter', 'modify', 'transform'] },
    'follow': { definition: 'Move behind to go where someone goes', example: 'Follow me please.', synonyms: ['trail', 'pursue', 'shadow'] },
    'open': { definition: 'Move so that a passage is accessible', example: 'Please open the door.', synonyms: ['unlock', 'unseal'] },
    'walk': { definition: 'Move at a regular pace on foot', example: 'I walk to school every day.', synonyms: ['stroll', 'march', 'pace'] },
    'win': { definition: 'Be successful in a competition', example: 'We won the game!', synonyms: ['succeed', 'triumph', 'prevail'] },
    'offer': { definition: 'Present for acceptance or rejection', example: 'I offer you my help.', synonyms: ['provide', 'give', 'present'] },
    'remember': { definition: 'Keep in one\'s memory', example: 'Remember to call me.', synonyms: ['recall', 'recollect', 'retain'] },
    'feel': { definition: 'Be aware of through physical sensation', example: 'I feel happy.', synonyms: ['sense', 'perceive', 'experience'] },
    'try': { definition: 'Make an attempt to do something', example: 'Please try your best.', synonyms: ['attempt', 'endeavor', 'strive'] },
    'leave': { definition: 'Go away from a place', example: 'I need to leave now.', synonyms: ['depart', 'exit', 'go'] },
    'call': { definition: 'Cater to the telephone signal', example: 'Please call me later.', synonyms: ['phone', 'ring', 'dial'] },
    'continue': { definition: 'Not stop; keep going', example: 'Let\'s continue learning.', synonyms: ['keep', 'carry on', 'proceed'] },
    'set': { definition: 'Put something in a specified place', example: 'Set the table for dinner.', synonyms: ['place', 'put', 'position'] },
    'learn': { definition: 'Gain knowledge or skill', example: 'Learn something new today.', synonyms: ['study', 'acquire', 'master'] },
    'add': { definition: 'Join something to make larger', example: 'Add more sugar please.', synonyms: ['include', 'append', 'attach'] },
    'spend': { definition: 'Pay out money for something', example: 'I spend money on books.', synonyms: ['pay', 'expend', 'use'] },
    'grow': { definition: 'Increase in size over time', example: 'Children grow quickly.', synonyms: ['develop', 'expand', 'increase'] },
    'live': { definition: 'Be alive', example: 'We live and learn.', synonyms: ['exist', 'survive', 'breathe'] },
    'tell': { definition: 'Say something to inform someone', example: 'Tell me the truth.', synonyms: ['say', 'inform', 'notify'] },
    'ask': { definition: 'Say something to get information', example: 'Can I ask a question?', synonyms: ['inquire', 'question', 'query'] },
    'use': { definition: 'Take or employ for a purpose', example: 'How do you use this word?', synonyms: ['employ', 'utilize', 'apply'] },
    'find': { definition: 'Discover or locate', example: 'I can find the answer.', synonyms: ['discover', 'locate', 'detect'] },
    'give': { definition: 'Transfer possession of something', example: 'Give me a chance.', synonyms: ['provide', 'offer', 'hand'] },
    'take': { definition: 'Lay hold of with one\'s hands', example: 'Take this book.', synonyms: ['grab', 'seize', 'hold'] },
    'get': { definition: 'Come to have or hold', example: 'Get some rest.', synonyms: ['obtain', 'receive', 'acquire'] },
    'make': { definition: 'Create or prepare', example: 'Make breakfast for me.', synonyms: ['create', 'produce', 'build'] },
    'go': { definition: 'Move from one place to another', example: 'Let\'s go shopping.', synonyms: ['move', 'travel', 'depart'] },
    'come': { definition: 'Move toward the speaker', example: 'Come here please.', synonyms: ['arrive', 'approach', 'approach'] },
    'see': { definition: 'Perceive with the eyes', example: 'I can see the mountain.', synonyms: ['watch', 'observe', 'view'] },
    'look': { definition: 'Direct one\'s gaze', example: 'Look at the board.', synonyms: ['gaze', 'stare', 'watch'] },
    'say': { definition: 'Utter words to convey meaning', example: 'What did you say?', synonyms: ['speak', 'tell', 'express'] },
    'eat': { definition: 'Put food into the mouth and chew', example: 'Let\'s eat dinner.', synonyms: ['consume', 'dine', 'chew'] },
    'drink': { definition: 'Take water or liquid into the mouth', example: 'I want to drink water.', synonyms: ['sip', 'gulp', 'imbibe'] },
    'buy': { definition: 'Obtain by paying money', example: 'I want to buy a car.', synonyms: ['purchase', 'acquire', 'shop'] },
    'sell': { definition: 'Give or hand over for money', example: 'We sell books.', synonyms: ['trade', 'market', 'retail'] },
    'send': { definition: 'Cause to go to a place', example: 'Send me an email.', synonyms: ['mail', 'dispatch', 'transmit'] },
    'receive': { definition: 'Be given or presented with', example: 'I received your letter.', synonyms: ['get', 'obtain', 'accept'] },
    'agree': { definition: 'Have the same opinion', example: 'I agree with you.', synonyms: ['consent', 'accept', 'approve'] },
    'wait': { definition: 'Stay where one is until something happens', example: 'Please wait for me.', synonyms: ['stay', 'remain', 'pause'] },
    'serve': { definition: 'Perform duties for someone', example: 'I serve customers every day.', synonyms: ['assist', 'help', 'attend'] },
    'die': { definition: 'Stop living', example: 'All living things will die.', synonyms: ['expire', 'pass away', 'perish'] },
    'sleep': { definition: 'Rest in a state of unconsciousness', example: 'I sleep eight hours daily.', synonyms: ['rest', 'nap', 'doze'] },
    
    // Common Nouns
    'time': { definition: 'The indefinite continued progress of existence', example: 'What time is it?', synonyms: ['moment', 'period', 'hour'] },
    'year': { definition: 'A period of twelve months', example: 'This year I will travel.', synonyms: ['annum'] },
    'people': { definition: 'Human beings in general', example: 'Many people like music.', synonyms: ['persons', 'folk', 'humans'] },
    'way': { definition: 'A method or manner of doing something', example: 'This is the right way.', synonyms: ['method', 'manner', 'path'] },
    'day': { definition: 'A period of twenty-four hours', example: 'Have a nice day!', synonyms: ['daytime', ' jornada'] },
    'man': { definition: 'An adult human male', example: 'He is a good man.', synonyms: ['guy', 'fellow', 'male'] },
    'woman': { definition: 'An adult human female', example: 'She is a kind woman.', synonyms: ['lady', 'female', 'girl'] },
    'child': { definition: 'A young human being', example: 'The child is playing.', synonyms: ['kid', 'boy', 'girl', 'youngster'] },
    'world': { definition: 'The earth and all its inhabitants', example: 'Travel around the world.', synonyms: ['earth', 'planet', 'globe'] },
    'life': { definition: 'The existence of an individual human being', example: 'Life is beautiful.', synonyms: ['existence', 'living', 'experience'] },
    'hand': { definition: 'The end part of the arm below the wrist', example: 'Raise your hand.', synonyms: ['palm', 'fist'] },
    'part': { definition: 'A piece or segment of something', example: 'This is part of the problem.', synonyms: ['piece', 'portion', 'section'] },
    'place': { definition: 'A particular position or point in space', example: 'This is a nice place.', synonyms: ['location', 'spot', 'site'] },
    'case': { definition: 'An instance of a particular situation', example: 'In this case, we can help.', synonyms: ['instance', 'example', 'situation'] },
    'week': { definition: 'A period of seven days', example: 'I will call next week.', synonyms: ['seven days'] },
    'company': { definition: 'A commercial business', example: 'She works for a big company.', synonyms: ['business', 'firm', 'corporation'] },
    'system': { definition: 'A set of things working together', example: 'The system is working well.', synonyms: ['framework', 'structure', 'method'] },
    'program': { definition: 'A set of related instructions', example: 'This program is useful.', synonyms: ['software', 'app', 'application'] },
    'question': { definition: 'A sentence worded to elicit information', example: 'I have a question.', synonyms: ['inquiry', 'query'] },
    'government': { definition: 'The group of people governing a country', example: 'The government made a decision.', synonyms: ['administration', 'state'] },
    'number': { definition: 'An arithmetical value', example: 'What is your phone number?', synonyms: ['figure', 'digit', 'numeral'] },
    'night': { definition: 'The period of darkness each day', example: 'Good night!', synonyms: ['evening', 'darkness'] },
    'point': { definition: 'A particular spot or place', example: 'This is a good point.', synonyms: ['spot', 'place', 'idea'] },
    'home': { definition: 'The place where one lives', example: 'Welcome home!', synonyms: ['house', 'residence', 'dwelling'] },
    'water': { definition: 'A colorless, transparent liquid', example: 'Drink more water.', synonyms: ['H2O', 'liquid'] },
    'room': { definition: 'A space within a building', example: 'This is my room.', synonyms: ['chamber', 'space'] },
    'family': { definition: 'A group of people related by blood', example: 'My family is big.', synonyms: ['relatives', 'kin', 'clan'] },
    'money': { definition: 'A medium of exchange', example: 'I need more money.', synonyms: ['cash', 'currency', 'funds'] },
    'story': { definition: 'An account of events', example: 'Tell me a story.', synonyms: ['tale', 'narrative'] },
    'fact': { definition: 'Something that is known to be true', example: 'It is a fact.', synonyms: ['truth', 'reality', 'detail'] },
    'month': { definition: 'Each of the twelve named periods of the year', example: 'This month is busy.', synonyms: ['period', 'cycle'] },
    'lot': { definition: 'A large number or amount', example: 'I have a lot of work.', synonyms: ['many', 'much', 'numerous'] },
    'right': { definition: 'That which is morally correct', example: 'You are right.', synonyms: ['correct', 'proper', 'just'] },
    'study': { definition: 'The devotion of time to study', example: 'Time for study.', synonyms: ['learning', 'education'] },
    'book': { definition: 'A written or printed work', example: 'I love this book.', synonyms: ['novel', 'publication'] },
    'eye': { definition: 'The organ of sight', example: 'Open your eyes.', synonyms: ['vision', 'sight'] },
    'job': { definition: 'A paid position of regular employment', example: 'I have a good job.', synonyms: ['work', 'occupation', 'career'] },
    'word': { definition: 'A single distinct unit of language', example: 'What does this word mean?', synonyms: ['term', 'vocable'] },
    'business': { definition: 'Commercial activity', example: 'Start a business.', synonyms: ['trade', 'commerce', 'enterprise'] },
    'issue': { definition: 'An important topic or problem', example: 'This is an important issue.', synonyms: ['matter', 'problem', 'topic'] },
    'side': { definition: 'A particular line of connection', example: 'This side of the building.', synonyms: ['edge', 'border', 'margin'] },
    'kind': { definition: 'A particular type or variety', example: 'What kind of food do you like?', synonyms: ['type', 'sort', 'variety'] },
    'head': { definition: 'The upper part of the body', example: 'Use your head.', synonyms: ['mind', 'brain'] },
    'house': { definition: 'A building for human habitation', example: 'This is my house.', synonyms: ['home', 'dwelling', 'residence'] },
    'service': { definition: 'The action of helping someone', example: 'Good customer service.', synonyms: ['assistance', 'help', 'support'] },
    'friend': { definition: 'A person with whom one has a bond', example: 'She is my best friend.', synonyms: ['companion', 'buddy', 'pal'] },
    'father': { definition: 'A male parent', example: 'My father is tall.', synonyms: ['dad', 'papa', 'daddy'] },
    'power': { definition: 'The ability to do something', example: 'Knowledge is power.', synonyms: ['ability', 'strength', 'control'] },
    'hour': { definition: 'A period of sixty minutes', example: 'It takes one hour.', synonyms: ['sixty minutes', 'time'] },
    'game': { definition: 'An activity for entertainment', example: 'Let\'s play a game.', synonyms: ['sport', 'play', 'fun'] },
    'line': { definition: 'A long thin mark on a surface', example: 'Draw a line.', synonyms: ['stroke', 'dash', 'mark'] },
    'member': { definition: 'A person belonging to a group', example: 'I am a member of this club.', synonyms: ['participant', 'associate'] },
    'law': { definition: 'The system of rules recognized by a country', example: 'Follow the law.', synonyms: ['rule', 'regulation', 'act'] },
    'car': { definition: 'A four-wheeled motor vehicle', example: 'I drive a car.', synonyms: ['automobile', 'vehicle', 'motor'] },
    'city': { definition: 'A large town', example: 'Beijing is a big city.', synonyms: ['town', 'metropolis', 'urban'] },
    'community': { definition: 'A group of people living in the same place', example: 'Our community is friendly.', synonyms: ['neighborhood', 'society', 'area'] },
    'name': { definition: 'A word by which a person is known', example: 'What is your name?', synonyms: ['title', 'label'] },
    'president': { definition: 'The elected head of a republic', example: 'The president gave a speech.', synonyms: ['leader', 'head', 'chief'] },
    'team': { definition: 'A group of people working together', example: 'Our team is strong.', synonyms: ['group', 'squad', 'unit'] },
    'minute': { definition: 'A period of sixty seconds', example: 'Wait a minute.', synonyms: ['sixty seconds', 'moment'] },
    'idea': { definition: 'A thought or suggestion', example: 'That is a good idea.', synonyms: ['thought', 'concept', 'notion'] },
    'body': { definition: 'The physical structure of a person', example: 'Take care of your body.', synonyms: ['form', 'figure', 'physique'] },
    'information': { definition: 'Facts provided or learned', example: 'Thank you for the information.', synonyms: ['data', 'facts', 'details'] },
    'back': { definition: 'The rear surface of the human body', example: 'My back hurts.', synonyms: ['rear', 'spine'] },
    'parent': { definition: 'A father or mother', example: 'My parents are kind.', synonyms: ['father', 'mother'] },
    'face': { definition: 'The front part of the head', example: 'She has a beautiful face.', synonyms: ['countenance', 'visage'] },
    'others': { definition: 'Other people or things', example: 'Help others.', synonyms: ['other people', 'the rest'] },
    'level': { definition: 'A position on a scale of rank', example: 'What is your English level?', synonyms: ['rank', 'stage', 'degree'] },
    'office': { definition: 'A room where business is conducted', example: 'I work in an office.', synonyms: ['workplace', 'studio'] },
    'door': { definition: 'A hinged barrier for entering', example: 'Open the door.', synonyms: ['entrance', 'gateway'] },
    'health': { definition: 'The state of being free from illness', example: 'Health is wealth.', synonyms: ['wellness', 'fitness', 'well-being'] },
    'person': { definition: 'A human being', example: 'Every person is different.', synonyms: ['individual', 'human', 'man'] },
    'art': { definition: 'The expression of human creativity', example: 'I love this piece of art.', synonyms: ['craft', 'work', 'creation'] },
    'war': { definition: 'A state of armed conflict', example: 'War brings suffering.', synonyms: ['battle', 'conflict', 'fighting'] },
    'history': { definition: 'The study of past events', example: 'History is interesting.', synonyms: ['past', 'chronicle'] },
    'party': { definition: 'A social gathering', example: 'Let\'s have a party!', synonyms: ['celebration', 'gathering', 'event'] },
    'result': { definition: 'The outcome of an action', example: 'What is the result?', synonyms: ['outcome', 'conclusion', 'effect'] },
    'change': { definition: 'Make or become different', example: 'Change is good.', synonyms: ['alter', 'modify', 'transform'] },
    'morning': { definition: 'The early part of the day', example: 'Good morning!', synonyms: ['dawn', 'daybreak', 'AM'] },
    'reason': { definition: 'A cause or explanation', example: 'What is the reason?', synonyms: ['cause', 'explanation', 'justification'] },
    'research': { definition: 'Systematic investigation', example: 'Do some research.', synonyms: ['study', 'investigation', 'inquiry'] },
    'girl': { definition: 'A female child', example: 'The girl is playing.', synonyms: ['female child', 'lass'] },
    'guy': { definition: 'An informal term for a man', example: 'He is a nice guy.', synonyms: ['man', 'fellow', 'chap'] },
    'moment': { definition: 'A very brief period of time', example: 'Wait a moment.', synonyms: ['second', 'instant', 'minute'] },
    'air': { definition: 'The invisible gaseous mixture', example: 'Fresh air is important.', synonyms: ['atmosphere', 'breeze'] },
    'teacher': { definition: 'A person who teaches', example: 'My teacher is kind.', synonyms: ['instructor', 'educator', 'tutor'] },
    'force': { definition: 'Physical power or strength', example: 'The force of the wind.', synonyms: ['power', 'strength', 'energy'] },
    'education': { definition: 'The process of receiving instruction', example: 'Education is important.', synonyms: ['learning', 'training', 'schooling'] },
    'student': { definition: 'A person studying at school', example: 'I am a student.', synonyms: ['learner', 'pupil', 'scholar'] },
    'school': { definition: 'An institution for educating children', example: 'I go to school every day.', synonyms: ['academy', 'institute', 'college'] },
    
    // Common Adverbs & Others
    'today': { definition: 'On or in the present day', example: 'What are you doing today?', synonyms: ['now', 'nowadays'] },
    'always': { definition: 'At all times; on every occasion', example: 'Always be positive.', synonyms: ['forever', 'constantly', 'perpetually'] },
    'never': { definition: 'At no time in the past or future', example: 'I will never give up.', synonyms: ['not ever', 'at no time'] },
    'also': { definition: 'In addition; too', example: 'I also want to go.', synonyms: ['too', 'as well', 'additionally'] },
    'very': { definition: 'In a high degree', example: 'This is very good.', synonyms: ['extremely', 'really', 'incredibly'] },
    'really': { definition: 'In reality; actually', example: 'I really appreciate it.', synonyms: ['truly', 'actually', 'genuinely'] },
    'probably': { definition: 'Almost certainly', example: 'I will probably come.', synonyms: ['likely', 'perhaps', 'maybe'] },
    'because': { definition: 'For the reason that', example: 'I study because I want to learn.', synonyms: ['since', 'as', 'for'] },
    'already': { definition: 'Before now or before a time', example: 'I have already finished.', synonyms: ['previously', 'yet'] },
    'still': { definition: 'To a greater degree than before', example: 'I am still waiting.', synonyms: ['yet', 'continue', 'even'] },
    'however': { definition: 'Nevertheless; but', example: 'However, I disagree.', synonyms: ['but', 'nevertheless', 'though'] },
    'often': { definition: 'At frequent intervals', example: 'I often read books.', synonyms: ['frequently', 'usually', 'regularly'] },
    'together': { definition: 'With or in proximity to another', example: 'Let\'s work together.', synonyms: ['collectively', 'jointly'] },
    'away': { definition: 'To or at a distance from a place', example: 'Go away!', synonyms: ['off', 'apart', 'distant'] },
    'again': { definition: 'Once more; another time', example: 'Try again!', synonyms: ['once more', 'anew'] },
    'usually': { definition: 'Under normal conditions', example: 'I usually wake up early.', synonyms: ['normally', 'generally', 'typically'] },
    'sure': { definition: 'Certain; definitely', example: 'Are you sure?', synonyms: ['certain', 'definitely', 'absolutely'] },
    'maybe': { definition: 'Perhaps; possibly', example: 'Maybe it will rain.', synonyms: ['perhaps', 'possibly', 'probably'] },
    'actually': { definition: 'In fact; really', example: 'I actually don\'t know.', synonyms: ['really', 'in fact', 'truly'] },
    
    // Technology & Modern Terms
    'computer': { definition: 'An electronic device for processing data', example: 'I use a computer every day.', synonyms: ['PC', 'laptop', 'machine'] },
    'internet': { definition: 'A global network of computers', example: 'The internet is useful.', synonyms: ['web', 'network', 'online'] },
    'email': { definition: 'Messages sent electronically', example: 'Send me an email.', synonyms: ['e-mail', 'electronic mail'] },
    'phone': { definition: 'A device for telecommunication', example: 'My phone is ringing.', synonyms: ['telephone', 'mobile', 'cell'] },
    'app': { definition: 'A software application', example: 'Download this app.', synonyms: ['application', 'software', 'program'] },
    'data': { definition: 'Facts and statistics collected', example: 'Analyze the data.', synonyms: ['information', 'statistics', 'figures'] },
    'technology': { definition: 'The application of scientific knowledge', example: 'Technology is advancing.', synonyms: ['tech', 'innovation', 'science'] },
    'online': { definition: 'Connected to the internet', example: 'I am online now.', synonyms: ['connected', 'internet-based'] },
    'website': { definition: 'A set of web pages', example: 'Visit our website.', synonyms: ['site', 'webpage', 'portal'] },
    'software': { definition: 'Programs and applications', example: 'Install this software.', synonyms: ['program', 'app', 'system'] },
    
    // Business & Work Terms
    'meeting': { definition: 'An assembly for discussion', example: 'We have a meeting.', synonyms: ['conference', 'gathering', 'session'] },
    'project': { definition: 'An individual undertaking', example: 'This is an important project.', synonyms: ['task', 'assignment', 'enterprise'] },
    'manager': { definition: 'A person responsible for controlling', example: 'The manager approved it.', synonyms: ['supervisor', 'boss', 'director'] },
    'employee': { definition: 'A person employed for wages', example: 'The employee works hard.', synonyms: ['worker', 'staff', 'personnel'] },
    'customer': { definition: 'A person who buys goods', example: 'The customer is always right.', synonyms: ['client', 'buyer', 'consumer'] },
    'market': { definition: 'A regular gathering to buy and sell', example: 'The market is busy.', synonyms: ['bazaar', 'trade', 'commerce'] },
    'product': { definition: 'An article produced for sale', example: 'This is a good product.', synonyms: ['goods', 'item', 'merchandise'] },
    'plan': { definition: 'A set of intended actions', example: 'Make a plan.', synonyms: ['scheme', 'strategy', 'arrangement'] },
    'goal': { definition: 'The object of one\'s effort', example: 'Achieve your goal.', synonyms: ['aim', 'objective', 'target'] },
    'success': { definition: 'The accomplishment of an aim', example: 'Success requires effort.', synonyms: ['achievement', 'victory', 'triumph'] },
    'failure': { definition: 'Lack of success', example: 'Learn from failure.', synonyms: ['defeat', 'setback', 'loss'] },
    'decision': { definition: 'A conclusion reached after consideration', example: 'Make a decision.', synonyms: ['choice', 'determination', 'judgment'] },
    'opportunity': { definition: 'A set of circumstances making things possible', example: 'This is a great opportunity.', synonyms: ['chance', 'opening', 'prospect'] },
    'experience': { definition: 'Practical contact with and observation of facts', example: 'Gain more experience.', synonyms: ['knowledge', 'practice', 'expertise'] },
    'skill': { definition: 'The ability to do something well', example: 'Develop your skills.', synonyms: ['talent', 'ability', 'expertise'] },
    'career': { definition: 'An occupation undertaken for a significant period', example: 'Build your career.', synonyms: ['profession', 'vocation', 'occupation'] },
    
    // Common Phrases
    'thank you': { definition: 'An expression of gratitude', example: 'Thank you very much!', synonyms: ['thanks', 'appreciate it'] },
    'good morning': { definition: 'A greeting used in the morning', example: 'Good morning everyone!', synonyms: ['morning', 'hello'] },
    'good night': { definition: 'A phrase said when parting at night', example: 'Good night, sleep well!', synonyms: ['goodbye', 'night'] },
    'how are you': { definition: 'An inquiry about someone\'s wellbeing', example: 'How are you today?', synonyms: ['how do you do', 'how\'s it going'] },
    'nice to meet you': { definition: 'A polite greeting upon first meeting', example: 'Nice to meet you!', synonyms: ['pleased to meet you', 'glad to know you'] },
    'see you later': { definition: 'A casual farewell', example: 'See you later!', synonyms: ['goodbye', 'bye', 'later'] },
    'take care': { definition: 'An expression of concern for someone', example: 'Take care!', synonyms: ['be careful', 'stay safe'] },
    'congratulations': { definition: 'An expression of praise for achievement', example: 'Congratulations on your success!', synonyms: ['well done', 'bravo'] },
    'no problem': { definition: 'An assurance that something is not inconvenient', example: 'No problem at all!', synonyms: ['you\'re welcome', 'sure thing'] },
    'of course': { definition: 'Obviously or certainly', example: 'Of course I will help.', synonyms: ['certainly', 'definitely', 'naturally'] },
  };

  // 中英文翻译词典（扩展版）
  static translations = {
    // 基础问候
    '你好': 'Hello',
    '您好': 'Hello / Hi',
    '早上好': 'Good morning',
    '晚上好': 'Good evening',
    '晚安': 'Good night',
    '再见': 'Goodbye / Bye',
    '明天见': 'See you tomorrow',
    '谢谢': 'Thank you',
    '非常感谢': 'Thank you very much',
    '不客气': 'You are welcome',
    '对不起': 'Sorry',
    '请': 'Please',
    '好的': 'Okay / OK',

    // 常用动词
    '学习': 'Study / Learn',
    '工作': 'Work',
    '吃饭': 'Eat',
    '喝水': 'Drink water',
    '睡觉': 'Sleep',
    '走路': 'Walk',
    '跑步': 'Run',
    '开车': 'Drive',
    '坐车': 'Take a car / Ride',
    '飞行': 'Fly',
    '游泳': 'Swim',
    '唱歌': 'Sing',
    '跳舞': 'Dance',
    '阅读': 'Read',
    '写作': 'Write',
    '说话': 'Speak / Talk',
    '听': 'Listen / Hear',
    '看': 'Look / See / Watch',
    '想': 'Think',
    '知道': 'Know',
    '理解': 'Understand',
    '记得': 'Remember',
    '忘记': 'Forget',
    '喜欢': 'Like',
    '爱': 'Love',
    '想要': 'Want',
    '需要': 'Need',
    '帮助': 'Help',
    '开始': 'Start / Begin',
    '结束': 'End / Finish',
    '等待': 'Wait',
    '找到': 'Find',
    '给': 'Give',
    '拿': 'Take',
    '买': 'Buy',
    '卖': 'Sell',
    '送': 'Send / Give',
    '收': 'Receive',
    '打电话': 'Call',
    '发短信': 'Send a message',
    '发送': 'Send',
    '接收': 'Receive',
    '打开': 'Open',
    '关闭': 'Close',
    '使用': 'Use',
    '尝试': 'Try',
    '继续': 'Continue',
    '停止': 'Stop',
    '改变': 'Change',
    '增加': 'Add / Increase',
    '减少': 'Reduce / Decrease',
    '提高': 'Improve / Increase',
    '完成': 'Complete / Finish',
    '准备': 'Prepare',
    '计划': 'Plan',
    '决定': 'Decide',
    '相信': 'Believe',
    '希望': 'Hope / Wish',
    '感觉': 'Feel',
    '认为': 'Think / Consider',
    '同意': 'Agree',
    '不同意': 'Disagree',
    '欢迎': 'Welcome',
    '庆祝': 'Celebrate',
    '分享': 'Share',
    '讨论': 'Discuss',
    '解释': 'Explain',
    '介绍': 'Introduce',
    '邀请': 'Invite',
    '推荐': 'Recommend',
    '建议': 'Suggest / Advise',
    '允许': 'Allow / Permit',
    '禁止': 'Prohibit / Forbid',

    // 常用名词
    '朋友': 'Friend',
    '家人': 'Family',
    '父亲': 'Father',
    '母亲': 'Mother',
    '兄弟': 'Brother',
    '姐妹': 'Sister',
    '儿子': 'Son',
    '女儿': 'Daughter',
    '丈夫': 'Husband',
    '妻子': 'Wife',
    '老师': 'Teacher',
    '学生': 'Student',
    '医生': 'Doctor',
    '护士': 'Nurse',
    '警察': 'Police',
    '工程师': 'Engineer',
    '律师': 'Lawyer',
    '商人': 'Businessman',
    '秘书': 'Secretary',
    '经理': 'Manager',
    '总统': 'President',
    '主席': 'Chairman',
    '老板': 'Boss',
    '员工': 'Employee',
    '客户': 'Customer / Client',
    '病人': 'Patient',
    '今天': 'Today',
    '明天': 'Tomorrow',
    '昨天': 'Yesterday',
    '现在': 'Now',
    '以后': 'Later / After',
    '之前': 'Before',
    '最近': 'Recently / Recently',
    '经常': 'Often',
    '有时': 'Sometimes',
    '总是': 'Always',
    '从不': 'Never',
    '早上': 'Morning',
    '下午': 'Afternoon',
    '晚上': 'Evening / Night',
    '中午': 'Noon',
    '周末': 'Weekend',
    '工作日': 'Weekday',
    '假期': 'Holiday / Vacation',
    '节日': 'Festival / Holiday',
    '房子': 'House',
    '家': 'Home',
    '房间': 'Room',
    '办公室': 'Office',
    '学校': 'School',
    '医院': 'Hospital',
    '商店': 'Shop / Store',
    '超市': 'Supermarket',
    '餐厅': 'Restaurant',
    '银行': 'Bank',
    '图书馆': 'Library',
    '电影院': 'Cinema / Movie theater',
    '公园': 'Park',
    '街道': 'Street / Road',
    '城市': 'City',
    '乡村': 'Countryside',
    '国家': 'Country / Nation',
    '世界': 'World',
    '公司': 'Company',
    '工厂': 'Factory',
    '酒店': 'Hotel',
    '机场': 'Airport',
    '车站': 'Station',
    '火车站': 'Train station',
    '汽车站': 'Bus station',
    '书': 'Book',
    '电脑': 'Computer',
    '手机': 'Phone / Mobile',
    '电视': 'Television / TV',
    '汽车': 'Car',
    '自行车': 'Bicycle',
    '飞机': 'Airplane',
    '火车': 'Train',
    '船': 'Ship / Boat',
    '衣服': 'Clothes',
    '鞋子': 'Shoes',
    '食物': 'Food',
    '水果': 'Fruit',
    '蔬菜': 'Vegetables',
    '水': 'Water',
    '咖啡': 'Coffee',
    '茶': 'Tea',
    '酒': 'Wine / Alcohol',
    '饮料': 'Beverage / Drink',
    '时间': 'Time',
    '年': 'Year',
    '月': 'Month',
    '星期': 'Week',
    '日': 'Day',
    '小时': 'Hour',
    '分钟': 'Minute',
    '秒': 'Second',
    '春天': 'Spring',
    '夏天': 'Summer',
    '秋天': 'Autumn / Fall',
    '冬天': 'Winter',
    '天气': 'Weather',
    '雨': 'Rain',
    '雪': 'Snow',
    '风': 'Wind',
    '云': 'Cloud',
    '太阳': 'Sun',
    '月亮': 'Moon',
    '星星': 'Star',
    '英语': 'English',
    '中文': 'Chinese',
    '语言': 'Language',
    '单词': 'Word',
    '句子': 'Sentence',
    '语法': 'Grammar',
    '发音': 'Pronunciation',
    '听力': 'Listening',
    '口语': 'Speaking / Oral',
    '翻译': 'Translation',
    '职业': 'Occupation / Profession',
    '事业': 'Career',
    '工资': 'Salary / Wage',
    '薪水': 'Salary',
    '生意': 'Business / Trade',
    '合同': 'Contract',
    '会议': 'Meeting',
    '项目': 'Project',
    '目标': 'Goal / Target',
    '成功': 'Success',
    '失败': 'Failure',
    '经验': 'Experience',
    '技能': 'Skill',
    '能力': 'Ability / Capability',
    '知识': 'Knowledge',
    '教育': 'Education',
    '培训': 'Training',
    '考试': 'Exam',
    '问题': 'Question / Problem',
    '答案': 'Answer',
    '原因': 'Reason / Cause',
    '结果': 'Result / Effect',
    '方法': 'Method / Way',
    '机会': 'Opportunity / Chance',
    '困难': 'Difficulty / Trouble',
    '麻烦': 'Problem / Trouble',
    '错误': 'Mistake / Error',
    '优点': 'Advantage / Merit',
    '缺点': 'Disadvantage / Drawback',
    '好处': 'Benefit / Advantage',
    '坏处': 'Disadvantage / Harm',
    '快乐': 'Happy',
    '高兴': 'Happy / Glad',
    '悲伤': 'Sad',
    '生气': 'Angry',
    '害怕': 'Afraid / Scared',
    '担心': 'Worried / Concerned',
    '紧张': 'Nervous',
    '兴奋': 'Excited',
    '无聊': 'Bored',
    '累': 'Tired',
    '饿': 'Hungry',
    '渴': 'Thirsty',
    '大': 'Big / Large',
    '小': 'Small / Little',
    '新': 'New',
    '旧': 'Old',
    '好': 'Good',
    '坏': 'Bad',
    '快': 'Fast / Quick',
    '慢': 'Slow',
    '高': 'High / Tall',
    '低': 'Low / Short',
    '长': 'Long',
    '短': 'Short',
    '热': 'Hot',
    '冷': 'Cold',
    '暖': 'Warm',
    '凉爽': 'Cool',
    '难': 'Difficult / Hard',
    '易': 'Easy / Simple',
    '重': 'Heavy',
    '轻': 'Light',
    '多': 'Many / Much',
    '少': 'Few / Little',
    '漂亮': 'Beautiful',
    '丑': 'Ugly',
    '年轻': 'Young',
    '老': 'Old',
    '富': 'Rich',
    '穷': 'Poor',
    '忙': 'Busy',
    '闲': 'Free / Idle',
    '干净': 'Clean',
    '脏': 'Dirty',
    '安静': 'Quiet',
    '吵': 'Noisy',
    '安全': 'Safe',
    '危险': 'Dangerous',
    '健康': 'Healthy',
    '病': 'Sick / Ill',
    '我': 'I / Me',
    '你': 'You',
    '他': 'He / Him',
    '她': 'She / Her',
    '它': 'It',
    '我们': 'We / Us',
    '你们': 'You (plural)',
    '他们': 'They / Them',
    '她们': 'They (female)',
    '它们': 'They (things)',
    '这个': 'This',
    '那个': 'That',
    '这些': 'These',
    '那些': 'Those',
    '谁': 'Who',
    '什么': 'What',
    '哪里': 'Where',
    '什么时候': 'When',
    '为什么': 'Why',
    '怎样': 'How',
    '多少': 'How many / How much',
    '几个': 'Several / A few',
    '所有': 'All',
    '每个': 'Every / Each',
    '一些': 'Some',
    '其他': 'Other / Others',
    '另一个': 'Another',
    '和': 'And',
    '或者': 'Or',
    '但是': 'But',
    '因为': 'Because',
    '所以': 'Therefore / So',
    '如果': 'If',
    '虽然': 'Although',
    '然后': 'Then / After',
    '之后': 'After',
    '当...时': 'When',
    '只要': 'As long as',
    '除非': 'Unless',
    '自从': 'Since',
    '直到': 'Until',

    // 常用短语
    '没问题': 'No problem',
    '当然': 'Of course / Certainly',
    '真的吗': 'Really?',
    '我明白了': 'I see / I understand',
    '我认为': 'I think / I believe',
    '你的名字': 'Your name',
    '我的名字': 'My name',
    '很高兴认识你': 'Nice to meet you',
    '多久': 'How long / How often',
    '多少钱': 'How much',
    '怎么样': 'How about / What about',
    '小心': 'Be careful',
    '加油': 'Come on / Keep going',
    '一路顺风': 'Have a safe trip',
    '生日快乐': 'Happy birthday',
    '新年快乐': 'Happy New Year',
    '圣诞快乐': 'Merry Christmas',
    '恭喜': 'Congratulations',
    '保重': 'Take care',
    '请稍等': 'Please wait a moment',
    '我能帮你吗': 'Can I help you?',
    '打扰一下': 'Excuse me',
    '请问': 'May I ask...',
    '不行': 'No / Not okay',
    '可以': 'Okay / Can / May',
    '不可以': 'Cannot / Not allowed',
    '做得好': 'Well done',
    '继续加油': 'Keep it up',
    '等一下': 'Wait a moment',
    '马上好': 'Almost done',
    '请进': 'Please come in',
    '请坐': 'Please sit down',
    '这边请': 'This way please',

    // 商务英语
    '预约': 'Appointment / Reservation',
    '出差': 'Business trip',
    '谈判': 'Negotiation',
    '报价': 'Quote / Quotation',
    '订单': 'Order',
    '付款': 'Payment',
    '发票': 'Invoice',
    '运输': 'Shipping / Transportation',
    '质量': 'Quality',
    '数量': 'Quantity',
    '价格': 'Price',
    '折扣': 'Discount',
    '利润': 'Profit',
    '成本': 'Cost',
    '预算': 'Budget',
    '投资': 'Investment',
    '合作': 'Cooperation / Collaboration',
    '协议': 'Agreement',
    '市场': 'Market',
    '服务': 'Service',
    '产品': 'Product',
    '品牌': 'Brand',
    '销售': 'Sales',
    '营销': 'Marketing',
    '管理': 'Management',
    '领导': 'Leadership',
    '团队': 'Team',
    '策略': 'Strategy',
    '执行': 'Execution / Implementation',

    // 日常场景
    '早餐': 'Breakfast',
    '午餐': 'Lunch',
    '晚餐': 'Dinner / Supper',
    '菜单': 'Menu',
    '账单': 'Bill',
    '小费': 'Tip',
    '订餐': 'Order food',
    '外卖': 'Takeout / Delivery',
    '排队': 'Queue / Line up',
    '入住': 'Check in',
    '退房': 'Check out',
    '护照': 'Passport',
    '签证': 'Visa',
    '行李': 'Luggage / Baggage',
    '票': 'Ticket',
    '身份证': 'ID card',
    '零钱': 'Change',
    '换钱': 'Exchange money',
    '迷路': 'Get lost',
    '方向': 'Direction',
    '左边': 'Left',
    '右边': 'Right',
    '直走': 'Go straight',
    '拐弯': 'Turn',
    '附近': 'Nearby / Around',
    '多远': 'How far',
    '等我': 'Wait for me',
    '快点': 'Hurry up',
    '慢慢来': 'Take your time',
    '小心点': 'Be careful',

    // 情感表达
    '我爱你': 'I love you',
    '我想你': 'I miss you',
    '太棒了': 'Awesome / Great',
    '太好了': 'Wonderful / Great',
    '恭喜你': 'Congratulations!',
    '节哀': 'My condolences',
    '祝你好运': 'Good luck',
    '祝你幸福': 'Wish you happiness',
    '早日康复': 'Get well soon',
  };

  // 生成英语对话回复
  static generateChatResponse(message) {
    for (const entry of this.englishResponses) {
      if (entry.pattern.test(message)) {
        const responses = entry.responses;
        return responses[Math.floor(Math.random() * responses.length)];
      }
    }
    // 默认回复
    return this.defaultResponses[Math.floor(Math.random() * this.defaultResponses.length)];
  }

  // 评估口语（模拟评分）
  static evaluateSpeaking(text, duration = 0) {
    const words = text.trim().split(/\s+/).filter(w => w.length > 0);
    const wordCount = words.length;
    
    // 基于长度、复杂度的模拟评分
    let baseScore = 60;
    if (wordCount > 5) baseScore += 10;
    if (wordCount > 10) baseScore += 10;
    if (wordCount > 20) baseScore += 10;
    
    // 随机微调
    const variance = Math.floor(Math.random() * 15) - 7;
    let score = Math.max(30, Math.min(100, baseScore + variance));
    
    const accuracy = Math.max(50, Math.min(100, score - 5 + Math.floor(Math.random() * 10)));
    const fluency = Math.max(50, Math.min(100, score - 3 + Math.floor(Math.random() * 10)));
    
    // 获取评语
    const commentRange = score >= 90 ? 90 : score >= 80 ? 80 : score >= 70 ? 70 : score >= 60 ? 60 : 50;
    const comments = this.scoreComments[commentRange];
    const comment = comments[Math.floor(Math.random() * comments.length)];
    
    // 改进建议
    const suggestions = [];
    if (accuracy < 80) suggestions.push('Pay attention to your pronunciation.');
    if (fluency < 80) suggestions.push('Try to speak more smoothly.');
    if (wordCount < 8) suggestions.push('Try to speak longer sentences.');
    suggestions.push('Practice speaking every day!');
    suggestions.push('Record yourself and listen back.');
    
    return {
      score,
      accuracy,
      fluency,
      wordCount,
      comment,
      suggestions: suggestions.slice(0, 3),
    };
  }

  // 单词解释
  static explainWord(word) {
    const searchWord = word.toLowerCase().trim();
    const entry = this.wordDefinitions[searchWord];
    
    if (entry) {
      return {
        word,
        definition: entry.definition,
        example: entry.example,
        synonyms: entry.synonyms,
      };
    }
    
    // 尝试查找短语
    for (const key of Object.keys(this.wordDefinitions)) {
      if (searchWord.includes(key) || key.includes(searchWord)) {
        const phraseEntry = this.wordDefinitions[key];
        return {
          word: key,
          definition: phraseEntry.definition,
          example: phraseEntry.example,
          synonyms: phraseEntry.synonyms,
          note: `Showing results for related term: "${key}"`,
        };
      }
    }
    
    // 提供更智能的默认回复
    const suggestions = this.getWordSuggestions(word);
    
    return {
      word,
      definition: `This is an English word that may require additional context.`,
      example: `Could you provide more context for the word "${word}"?`,
      synonyms: suggestions.length > 0 ? suggestions : ['related', 'similar'],
      note: suggestions.length > 0 
        ? `Did you mean: ${suggestions.join(', ')}?` 
        : 'I don\'t have this word in my dictionary yet. Try another common word!',
    };
  }
  
  // 获取单词建议
  static getWordSuggestions(word) {
    const searchWord = word.toLowerCase().trim();
    const suggestions = [];
    
    // 检查是否有相似的单词
    const commonWords = Object.keys(this.wordDefinitions);
    
    for (const knownWord of commonWords) {
      // 首字母相同
      if (knownWord[0] === searchWord[0]) {
        // 长度相似
        if (Math.abs(knownWord.length - searchWord.length) <= 2) {
          suggestions.push(knownWord);
        }
      }
      // 包含关系
      if (knownWord.includes(searchWord) || searchWord.includes(knownWord)) {
        if (!suggestions.includes(knownWord)) {
          suggestions.push(knownWord);
        }
      }
    }
    
    return suggestions.slice(0, 5);
  }

  // 翻译功能（中英文）- 改进版
  static translate(text) {
    const originalText = text.trim();
    
    // 中文转英文
    if (/[\u4e00-\u9fa5]/.test(text)) {
      let translatedText = originalText;
      let hasMatch = false;
      
      // 按长度排序，优先匹配较长的词组
      const sortedEntries = Object.entries(this.translations).sort((a, b) => b[0].length - a[0].length);
      
      for (const [chinese, english] of sortedEntries) {
        if (originalText.includes(chinese)) {
          translatedText = translatedText.replace(new RegExp(this.escapeRegExp(chinese), 'g'), english);
          hasMatch = true;
        }
      }
      
      if (hasMatch) {
        return {
          source: originalText,
          translation: translatedText,
          direction: 'zh-en',
          confidence: 'high',
        };
      }
      
      // 没有精确匹配，尝试部分匹配
      const partialMatches = this.findPartialMatches(originalText, 'zh');
      if (partialMatches.length > 0) {
        return {
          source: originalText,
          translation: `Partial translation: ${partialMatches.join(', ')}`,
          direction: 'zh-en',
          confidence: 'partial',
          note: 'Some words were translated. For full sentence translation, try simpler phrases.',
          suggestions: partialMatches,
        };
      }
      
      // 完全没有匹配
      return {
        source: originalText,
        translation: '(No matching translation found)',
        direction: 'zh-en',
        confidence: 'low',
        note: 'Try using simpler words or common phrases. I can translate individual words like: 你好, 谢谢, 学习, 工作, etc.',
        availableCategories: ['greetings', 'daily life', 'business', 'emotions', 'common verbs', 'common nouns'],
      };
    }
    
    // 英文转中文
    const lowerText = originalText.toLowerCase();
    let translatedText = originalText;
    let hasMatch = false;
    
    // 构建反向映射表
    const englishToChinese = {};
    for (const [chinese, english] of Object.entries(this.translations)) {
      const englishVariants = english.split(' / ');
      for (const variant of englishVariants) {
        englishToChinese[variant.toLowerCase()] = chinese;
      }
    }
    
    // 按长度排序，优先匹配较长的词组
    const sortedEnglish = Object.entries(englishToChinese).sort((a, b) => b[0].length - a[0].length);
    
    for (const [english, chinese] of sortedEnglish) {
      const regex = new RegExp(this.escapeRegExp(english), 'gi');
      if (regex.test(lowerText)) {
        translatedText = translatedText.replace(new RegExp(this.escapeRegExp(english), 'gi'), chinese);
        hasMatch = true;
      }
    }
    
    if (hasMatch) {
      return {
        source: originalText,
        translation: translatedText,
        direction: 'en-zh',
        confidence: 'high',
      };
    }
    
    // 没有精确匹配
    const partialMatches = this.findPartialMatches(originalText, 'en');
    if (partialMatches.length > 0) {
      return {
        source: originalText,
        translation: `部分翻译: ${partialMatches.join(', ')}`,
        direction: 'en-zh',
        confidence: 'partial',
        note: '部分单词已翻译。尝试使用更简单的单词。',
      };
    }
    
    return {
      source: originalText,
      translation: '（未找到匹配的翻译）',
      direction: 'en-zh',
      confidence: 'low',
      note: '请尝试使用更简单的单词或常见短语。我可以翻译的单词包括: hello, thank you, study, work, happy 等。',
    };
  }
  
  // 转义正则表达式特殊字符
  static escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
  
  // 查找部分匹配
  static findPartialMatches(text, direction) {
    const matches = [];
    const minLength = 2;
    
    if (direction === 'zh') {
      // 中文字符提取
      const chineseChars = text.match(/[\u4e00-\u9fa5]+/g) || [];
      for (const char of chineseChars.join('')) {
        if (char.length >= minLength) {
          const entry = this.translations[char];
          if (entry) {
            matches.push(`${char} = ${entry}`);
          }
        }
      }
    } else {
      // 英文字符提取
      const words = text.toLowerCase().match(/[a-z]+/g) || [];
      const englishToChinese = {};
      for (const [chinese, english] of Object.entries(this.translations)) {
        const englishVariants = english.split(' / ');
        for (const variant of englishVariants) {
          englishToChinese[variant.toLowerCase()] = chinese;
        }
      }
      
      for (const word of words) {
        if (word.length >= minLength) {
          const chinese = englishToChinese[word];
          if (chinese) {
            matches.push(`${word} = ${chinese}`);
          }
        }
      }
    }
    
    return [...new Set(matches)]; // 去重
  }

  // 语法检查（模拟）
  static checkGrammar(text) {
    const issues = [];
    const suggestions = [];
    
    // 简单的语法检查模拟
    const words = text.split(/\s+/);
    
    if (words.length > 0 && !/^[A-Z]/.test(words[0])) {
      issues.push('Sentence should start with a capital letter.');
      suggestions.push(`Try: ${words[0].charAt(0).toUpperCase() + words[0].slice(1)}${words.slice(1).join(' ')}`);
    }
    
    if (!/[.!?]$/.test(text.trim())) {
      issues.push('Sentence should end with punctuation.');
      suggestions.push('Add a period (.) at the end.');
    }
    
    // 常见错误检查
    const commonErrors = {
      'i ': 'I ',
      'dont': "don't",
      'cant': "can't",
      'wont': "won't",
      'isnt': "isn't",
      'wasnt': "wasn't",
    };
    
    for (const [error, correction] of Object.entries(commonErrors)) {
      if (text.toLowerCase().includes(error)) {
        issues.push(`Consider correcting "${error}" to "${correction}"`);
      }
    }
    
    return {
      originalText: text,
      isCorrect: issues.length === 0,
      issues,
      suggestions: suggestions.slice(0, 3),
      overallComment: issues.length === 0 ? 'Great grammar!' : 'Some minor improvements needed.',
    };
  }
}

module.exports = AIService;

export interface CommandResult {
  success: boolean;
  message: string;
  action?: string;
  url?: string;
  steps?: CommandStep[];
  information?: string;
  sources?: string[];
  isMultiTask?: boolean;
  tasks?: TaskResult[];
  followUpSuggestions?: string[];
}

export interface TaskResult {
  taskNumber: number;
  command: string;
  result: CommandResult;
  status: 'completed' | 'failed' | 'pending';
}

export interface CommandStep {
  type: 'navigate' | 'search' | 'click' | 'wait' | 'type' | 'key' | 'clear';
  target?: string;
  value?: string;
  selector?: string;
  description: string;
}

export interface WebsiteMapping {
  [key: string]: string;
}

export interface MultitaskResult {
  taskNumber: number;
  command: string;
  result: CommandResult;
  status: 'completed' | 'failed' | 'pending';
}

export class VoiceCommandProcessor {
  private websiteMap: WebsiteMapping;
  private previousCommandResult: CommandResult | null = null;
  private stateTimeout: NodeJS.Timeout | null = null;

  constructor() {
    this.websiteMap = {
      'google': 'https://www.google.com',
      'youtube': 'https://www.youtube.com',
      'facebook': 'https://www.facebook.com',
      'amazon': 'https://www.amazon.com',
      'twitter': 'https://www.twitter.com',
      'instagram': 'https://www.instagram.com',
      'linkedin': 'https://www.linkedin.com',
      'reddit': 'https://www.reddit.com',
      'wikipedia': 'https://www.wikipedia.org',
      'github': 'https://www.github.com',
      'stackoverflow': 'https://www.stackoverflow.com',
      'netflix': 'https://www.netflix.com',
      'spotify': 'https://open.spotify.com',
      'whatsapp': 'https://web.whatsapp.com',
      'gmail': 'https://mail.google.com',
      'outlook': 'https://outlook.live.com',
      'yahoo': 'https://www.yahoo.com',
      'bing': 'https://www.bing.com',
      'pinterest': 'https://www.pinterest.com',
      'tumblr': 'https://www.tumblr.com',
      'discord': 'https://discord.com',
      'slack': 'https://slack.com',
      'zoom': 'https://zoom.us',
      'microsoft': 'https://www.microsoft.com',
      'apple': 'https://www.apple.com',
      'dropbox': 'https://www.dropbox.com',
      'drive': 'https://drive.google.com',
      'onedrive': 'https://onedrive.live.com',
      'twitch': 'https://www.twitch.tv',
      'ebay': 'https://www.ebay.com',
      'aliexpress': 'https://www.aliexpress.com',
      'shopify': 'https://www.shopify.com',
      'etsy': 'https://www.etsy.com',
      'paypal': 'https://www.paypal.com',
      'stripe': 'https://www.stripe.com',
      'medium': 'https://medium.com',
      'dev': 'https://dev.to',
      'codepen': 'https://codepen.io',
      'replit': 'https://replit.com',
      'vercel': 'https://vercel.com',
      'netlify': 'https://netlify.com',
      'heroku': 'https://heroku.com',
      'aws': 'https://aws.amazon.com',
      'azure': 'https://azure.microsoft.com',
      'gcp': 'https://cloud.google.com',
      'docker': 'https://www.docker.com',
      'kubernetes': 'https://kubernetes.io',
      'sportsdirect': 'https://www.sportsdirect.com',
      'sports direct': 'https://www.sportsdirect.com',
      'nike': 'https://www.nike.com',
      'adidas': 'https://www.adidas.com',
      'puma': 'https://www.puma.com',
      'under armour': 'https://www.underarmour.com',
      'zara': 'https://www.zara.com',
      'h&m': 'https://www.hm.com',
      'uniqlo': 'https://www.uniqlo.com',
      'forever21': 'https://www.forever21.com',
      'target': 'https://www.target.com',
      'walmart': 'https://www.walmart.com',
      'costco': 'https://www.costco.com',
      'bestbuy': 'https://www.bestbuy.com',
      'best buy': 'https://www.bestbuy.com',
      'bbc': 'https://www.bbc.com',
      'cnn': 'https://www.cnn.com',
      'reuters': 'https://www.reuters.com',
      'guardian': 'https://www.theguardian.com',
      'nytimes': 'https://www.nytimes.com',
      'new york times': 'https://www.nytimes.com',
      'wsj': 'https://www.wsj.com',
      'wall street journal': 'https://www.wsj.com',
      'forbes': 'https://www.forbes.com',
      'techcrunch': 'https://techcrunch.com',
      'imdb': 'https://www.imdb.com',
      'hulu': 'https://www.hulu.com',
      'disney': 'https://www.disney.com',
      'disneyplus': 'https://www.disneyplus.com',
      'disney+': 'https://www.disneyplus.com',
      'hbo': 'https://www.hbo.com',
      'prime video': 'https://www.primevideo.com',
      'paramount': 'https://www.paramountplus.com',
      'peacock': 'https://www.peacocktv.com',
      'tiktok': 'https://www.tiktok.com',
      'snapchat': 'https://www.snapchat.com',
      'telegram': 'https://web.telegram.org',
      'signal': 'https://signal.org',
      'skype': 'https://www.skype.com',
      'teams': 'https://teams.microsoft.com',
      'meet': 'https://meet.google.com',
      'google meet': 'https://meet.google.com',
      'booking': 'https://www.booking.com',
      'airbnb': 'https://www.airbnb.com',
      'expedia': 'https://www.expedia.com',
      'maps': 'https://maps.google.com',
      'google maps': 'https://maps.google.com',
      'uber': 'https://www.uber.com',
      'lyft': 'https://www.lyft.com',
      'tripadvisor': 'https://www.tripadvisor.com',
      'payoneer': 'https://www.payoneer.com',
      'wise': 'https://wise.com',
      'revolut': 'https://www.revolut.com',
      'coinbase': 'https://www.coinbase.com',
      'binance': 'https://www.binance.com',
      'kraken': 'https://www.kraken.com',
      'robinhood': 'https://robinhood.com',
      'etoro': 'https://www.etoro.com',
      'ubereats': 'https://www.ubereats.com',
      'uber eats': 'https://www.ubereats.com',
      'doordash': 'https://www.doordash.com',
      'grubhub': 'https://www.grubhub.com',
      'deliveroo': 'https://deliveroo.com',
      'just eat': 'https://www.just-eat.com',
      'zomato': 'https://www.zomato.com',
      'swiggy': 'https://www.swiggy.com',
      'coursera': 'https://www.coursera.org',
      'udemy': 'https://www.udemy.com',
      'edx': 'https://www.edx.org',
      'khan academy': 'https://www.khanacademy.org',
      'duolingo': 'https://www.duolingo.com',
      'codecademy': 'https://www.codecademy.com',
      'freecodecamp': 'https://www.freecodecamp.org',
      'leetcode': 'https://leetcode.com',
      'hackerrank': 'https://www.hackerrank.com',
      'notion': 'https://www.notion.so',
      'trello': 'https://trello.com',
      'asana': 'https://asana.com',
      'monday': 'https://monday.com',
      'airtable': 'https://airtable.com',
      'figma': 'https://www.figma.com',
      'canva': 'https://www.canva.com',
      'adobe': 'https://www.adobe.com',
      'photoshop': 'https://www.adobe.com/products/photoshop.html',
      'fitbit': 'https://www.fitbit.com',
      'myfitnesspal': 'https://www.myfitnesspal.com',
      'strava': 'https://www.strava.com',
      'peloton': 'https://www.onepeloton.com',
      'nike training': 'https://www.nike.com/ntc-app',
      'headspace': 'https://www.headspace.com',
      'calm': 'https://www.calm.com',
      'steam': 'https://store.steampowered.com',
      'epic games': 'https://www.epicgames.com',
      'origin': 'https://www.origin.com',
      'battlenet': 'https://www.battle.net',
      'playstation': 'https://www.playstation.com',
      'xbox': 'https://www.xbox.com',
      'nintendo': 'https://www.nintendo.com',
      'roblox': 'https://www.roblox.com',
      'minecraft': 'https://www.minecraft.net',
    };
  }

  processCommand(command: string): CommandResult {
    const normalizedCommand = command.toLowerCase().trim();
    
    if (this.stateTimeout) {
      clearTimeout(this.stateTimeout);
      this.stateTimeout = null;
    }
    
    // Check for contextual follow-up commands first
    if (this.previousCommandResult && this.isFollowUpCommand(normalizedCommand)) {
      const followUpResult = this.processFollowUpAction(normalizedCommand);
      this.previousCommandResult = followUpResult;
      this.stateTimeout = setTimeout(() => {
        this.previousCommandResult = null;
      }, 30000);
      return followUpResult;
    }
    
    const result = this.processNonContextualCommand(normalizedCommand);
    
    this.previousCommandResult = result;
    this.stateTimeout = setTimeout(() => {
      this.previousCommandResult = null;
    }, 30000);
    
    return result;
  }

  private processNonContextualCommand(normalizedCommand: string): CommandResult {
    if (this.isMultiTaskCommand(normalizedCommand)) {
      return this.processMultiTaskCommand(normalizedCommand);
    }
    
    if (this.isCompoundCommand(normalizedCommand)) {
      return this.processCompoundCommand(normalizedCommand);
    }
    
    const complexActionResult = this.processComplexAction(normalizedCommand);
    if (complexActionResult.success) {
      return complexActionResult;
    }
    
    if (normalizedCommand.includes('open')) {
      return this.processOpenCommand(normalizedCommand);
    }
    
    if (normalizedCommand.includes('go to')) {
      return this.processGoToCommand(normalizedCommand);
    }
    
    if (normalizedCommand.includes('navigate to')) {
      return this.processNavigateCommand(normalizedCommand);
    }
    
    if (normalizedCommand.includes('visit')) {
      return this.processVisitCommand(normalizedCommand);
    }
    
    const informationResult = this.processInformationRequest(normalizedCommand);
    if (informationResult.success) {
      return informationResult;
    }
    
    return this.processDirectWebsiteCommand(normalizedCommand);
  }

  private isFollowUpCommand(command: string): boolean {
    if (!this.previousCommandResult) return false;
    
    const previousAction = this.previousCommandResult.action;
    const previousUrl = this.previousCommandResult.url || '';
    
    if (previousAction === 'open_website') {
      if (previousUrl.includes('youtube')) {
        return command.includes('play') || command.includes('search') || command.includes('song') || command.includes('music');
      }
      
      if (previousUrl.includes('spotify')) {
        return command.includes('play') || command.includes('search') || command.includes('song') || command.includes('music');
      }
      
      if (previousUrl.includes('amazon') || previousUrl.includes('ebay')) {
        return command.includes('search') || command.includes('buy') || command.includes('find') || command.includes('cloths');
      }
      
      if (previousUrl.includes('google') || previousUrl.includes('bing')) {
        return command.includes('search') || command.includes('look up') || command.includes('find');
      }
    }
    
    return false;
  }
  
  private processFollowUpAction(command: string): CommandResult {
    const previousResult = this.previousCommandResult;
    if (!previousResult || previousResult.action !== 'open_website') {
      return { success: false, message: 'No relevant previous action to follow up on.' };
    }
    
    const targetUrl = previousResult.url || '';
    
    if (targetUrl.includes('youtube')) {
      return this.processYouTubeAction(command);
    }
    
    if (targetUrl.includes('spotify')) {
      return this.processSpotifyAction(command);
    }
    
    if (targetUrl.includes('amazon')) {
      return this.processAmazonAction(command);
    }
    
    if (targetUrl.includes('google')) {
      return this.processGoogleSearch(command);
    }
    
    return { success: false, message: 'Could not process the follow-up command in the current context.' };
  }
  
  private isMultiTaskCommand(command: string): boolean {
    const numberedItems = command.match(/\d+\.\s*[^0-9]+/g);
    return !!(numberedItems && numberedItems.length > 1);
  }

  private isCompoundCommand(command: string): boolean {
    return command.includes(' and ') && !command.includes('1.') && !command.includes('2.');
  }

  private processCompoundCommand(command: string): CommandResult {
    const parts = command.split(' and ').map(part => part.trim());
    
    const taskResults: TaskResult[] = parts.map((part, index) => {
      const result = this.processSingleTask(part);
      return {
        taskNumber: index + 1,
        command: part,
        result: result,
        status: result.success ? 'completed' : 'failed'
      };
    });
    
    const completedTasks = taskResults.filter(t => t.status === 'completed').length;
    const totalTasks = taskResults.length;
    
    const followUpSuggestions = this.generateFollowUpSuggestions(taskResults);
    
    return {
      success: true,
      message: `Concurrent compound execution: ${completedTasks}/${totalTasks} tasks processed simultaneously`,
      action: 'multitask',
      isMultiTask: true,
      tasks: taskResults,
      followUpSuggestions
    };
  }

  private processMultiTaskCommand(command: string): CommandResult {
    const tasks = this.parseNumberedList(command);
    
    if (tasks.length === 0) {
      return {
        success: false,
        message: 'No valid tasks found in the command',
        action: 'multitask',
        isMultiTask: true,
        tasks: []
      };
    }
    
    const taskResults: TaskResult[] = tasks.map((task) => {
      const result = this.processSingleTask(task.command);
      return {
        taskNumber: task.number,
        command: task.command,
        result: result,
        status: result.success ? 'completed' : 'failed'
      };
    });
    
    const completedTasks = taskResults.filter(t => t.status === 'completed').length;
    const totalTasks = taskResults.length;
    
    const followUpSuggestions = this.generateFollowUpSuggestions(taskResults);
    
    return {
      success: true,
      message: `Concurrent execution: ${completedTasks}/${totalTasks} tasks processed simultaneously`,
      action: 'multitask',
      isMultiTask: true,
      tasks: taskResults,
      followUpSuggestions
    };
  }

  private parseNumberedList(command: string): { number: number, command: string }[] {
    const tasks: { number: number, command: string }[] = [];
    const numberedItems = command.match(/(\d+)\.\s*([^0-9]+?)(?=\s*\d+\.|$)/g);
    
    if (numberedItems) {
      for (const item of numberedItems) {
        const match = item.match(/^(\d+)\.\s*(.+)/);
        if (match) {
          tasks.push({
            number: parseInt(match[1]),
            command: match[2].trim()
          });
        }
      }
    }
    
    return tasks;
  }

  private processSingleTask(command: string): CommandResult {
    const normalizedCommand = command.toLowerCase().trim();
    
    const complexActionResult = this.processComplexAction(normalizedCommand);
    if (complexActionResult.success) {
      return complexActionResult;
    }
    
    if (normalizedCommand.includes('open')) {
      return this.processOpenCommand(normalizedCommand);
    }
    
    if (normalizedCommand.includes('go to')) {
      return this.processGoToCommand(normalizedCommand);
    }
    
    if (normalizedCommand.includes('navigate to')) {
      return this.processNavigateCommand(normalizedCommand);
    }
    
    if (normalizedCommand.includes('visit')) {
      return this.processVisitCommand(normalizedCommand);
    }
    
    const informationResult = this.processInformationRequest(normalizedCommand);
    if (informationResult.success) {
      return informationResult;
    }
    
    return this.processDirectWebsiteCommand(normalizedCommand);
  }

  private processInformationRequest(command: string): CommandResult {
    const questionPatterns = [
      /^(what|who|where|when|why|how|which|tell me about|explain|describe|define)/i,
      /^(is|are|was|were|do|does|did|can|could|would|should|will)/i,
      /(about|information|details|facts|history|meaning|definition)/i,
      /\?$/,
      /^(i want to know|i need to know|i'm curious about|show me|find out about)/i,
      /\b(look up|find information about|research)\b/i,
      /^(tell me|show me|give me|find me|get me)/i
    ];
    
    const isQuestion = questionPatterns.some(pattern => pattern.test(command));
    
    const standaloneTopics = [
      'artificial intelligence', 'machine learning', 'climate change', 'global warming',
      'space', 'universe', 'solar system', 'history', 'medicine', 'health', 'science',
      'technology', 'programming', 'coding', 'javascript', 'python', 'react', 'nodejs',
      'covid', 'coronavirus', 'vaccine', 'pandemic', 'economy', 'stock market',
      'cryptocurrency', 'bitcoin', 'blockchain', 'web3', 'nft', 'metaverse',
      'politics', 'government', 'democracy', 'election', 'president', 'congress',
      'education', 'university', 'college', 'school', 'learning', 'study',
      'food', 'cooking', 'recipe', 'nutrition', 'diet', 'fitness', 'exercise',
      'travel', 'vacation', 'tourism', 'hotel', 'flight', 'car', 'transportation',
      'movie', 'film', 'music', 'song', 'book', 'novel', 'game', 'sport',
      'weather', 'climate', 'temperature', 'rain', 'snow', 'storm', 'hurricane',
      'business', 'company', 'startup', 'entrepreneur', 'marketing', 'sales',
      'job', 'career', 'work', 'employment', 'salary', 'interview', 'resume'
    ];
    
    const isStandaloneTopic = standaloneTopics.some(topic => 
      command.toLowerCase().includes(topic.toLowerCase())
    );
    
    if (isQuestion || isStandaloneTopic) {
      return {
        success: true,
        message: "I'll provide information about that topic",
        action: 'information_request',
        information: this.generateInformationResponse(command)
      };
    }
    
    return { success: false, message: "" };
  }

  private generateInformationResponse(command: string): string {
    const topic = this.extractTopicFromCommand(command);
    const response = this.getContextualResponse(topic, command);
    
    return `${response}

🌐 **Need more specific information?**
I can help you search for current details about "${topic}":

• Search Google for latest information
• Find Wikipedia articles and educational resources
• Look up news and recent developments
• Access official websites and documentation

💡 **Quick Actions**: 
- Say "search Google for ${topic}" for current information
- Ask "find ${topic} on Wikipedia" for detailed explanations
- Request "${topic} news" for recent developments

Would you like me to search for more specific information about "${topic}"?`;
  }

  private getContextualResponse(topic: string, originalCommand: string): string {
    const topicLower = topic.toLowerCase();
    
    if (topicLower.includes('artificial intelligence') || topicLower.includes('ai')) {
      return `🤖 **About Artificial Intelligence**:

Artificial Intelligence (AI) is a technology that enables machines to perform tasks that typically require human intelligence, such as learning, reasoning, and problem-solving.

**Key Areas**:
• Machine Learning - algorithms that improve through experience
• Natural Language Processing - understanding human language
• Computer Vision - interpreting visual information
• Robotics - physical AI applications

**Current Applications**:
• Voice assistants (like this one!)
• Recommendation systems
• Autonomous vehicles
• Medical diagnosis
• Financial analysis`;
    }
    
    if (topicLower.includes('india')) {
      return `🇮🇳 **About India**:

India is the world's largest democracy and second-most populous country, located in South Asia.

**Key Facts**:
• Capital: New Delhi
• Population: Over 1.4 billion people
• Languages: Hindi, English, and 22 official regional languages
• Currency: Indian Rupee (INR)
• Government: Federal parliamentary republic

**Notable Features**:
• Rich cultural heritage spanning thousands of years
• Major technology and software development hub
• Diverse landscapes from Himalayas to tropical beaches
• Home to major religions: Hinduism, Islam, Christianity, Sikhism`;
    }
    
    if (topicLower.includes('machine learning')) {
      return `🧠 **About Machine Learning**:

Machine Learning is a subset of AI that enables computers to learn and improve from experience without being explicitly programmed.

**How it Works**:
• Algorithms analyze patterns in data
• Models are trained on examples
• System makes predictions on new data
• Performance improves with more data

**Types**:
• Supervised Learning - learns from labeled examples
• Unsupervised Learning - finds patterns in unlabeled data
• Reinforcement Learning - learns through trial and error

**Applications**:
• Image recognition, speech processing, recommendations, fraud detection`;
    }
    
    if (topicLower.includes('javascript')) {
      return `💻 **About JavaScript**:

JavaScript is a versatile programming language primarily used for web development.

**Key Features**:
• Dynamic typing and interpreted execution
• Runs in browsers and on servers (Node.js)
• Event-driven and asynchronous programming
• Supports object-oriented and functional programming

**Common Uses**:
• Frontend web development (React, Vue, Angular)
• Backend development (Node.js, Express)
• Mobile app development (React Native)
• Desktop applications (Electron)
• Game development and data visualization`;
    }
    
    if (topicLower.includes('python')) {
      return `🐍 **About Python**:

Python is a high-level programming language known for its simplicity and readability.

**Key Features**:
• Easy-to-read syntax
• Extensive standard library
• Cross-platform compatibility
• Strong community support

**Popular Uses**:
• Web development (Django, Flask)
• Data science and machine learning
• Automation and scripting
• Scientific computing
• Artificial intelligence development`;
    }
    
    if (topicLower.includes('bitcoin') || topicLower.includes('cryptocurrency')) {
      return `₿ **About Cryptocurrency & Bitcoin**:

Cryptocurrency is digital money secured by cryptography and operated on decentralized networks.

**Bitcoin Basics**:
• First cryptocurrency created in 2009
• Decentralized digital currency
• Uses blockchain technology
• Limited supply of 21 million coins

**Key Concepts**:
• Blockchain: Distributed ledger technology
• Mining: Process of validating transactions
• Wallets: Software to store and manage crypto
• Volatility: Prices can fluctuate significantly`;
    }
    
    if (topicLower.includes('programming') || topicLower.includes('coding')) {
      return `🖥️ **About Programming**:

Programming is the process of creating instructions for computers to solve problems and automate tasks.

**Popular Languages**:
• JavaScript - Web development
• Python - Data science, AI, web development
• Java - Enterprise applications
• C++ - System programming, games
• Swift - iOS development
• Kotlin - Android development
• PHP - Backend web development
• SQL - Database management

**Key Concepts**:
• Variables and data types
• Control structures (loops, conditions)
• Functions and algorithms
• Object-oriented programming
• Problem-solving and logical thinking`;
    }
    
    if (topicLower.includes('climate change') || topicLower.includes('global warming')) {
      return `🌍 **About Climate Change**:

Climate change refers to long-term shifts in global temperatures and weather patterns due to human activities.

**Key Causes**:
• Greenhouse gas emissions from fossil fuels
• Deforestation and land use changes
• Industrial processes and agriculture
• Transportation and energy production

**Current Effects**:
• Rising global temperatures
• Melting ice caps and glaciers
• Sea level rise
• Extreme weather events
• Ecosystem disruption`;
    }
    
    if (topicLower.includes('space') || topicLower.includes('universe') || topicLower.includes('solar system')) {
      return `🚀 **About Space & Universe**:

Space exploration and astronomy help us understand our place in the universe.

**Solar System**:
• Sun and 8 planets (Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune)
• Asteroid belt between Mars and Jupiter
• Kuiper Belt beyond Neptune
• Oort Cloud at the edge of our solar system

**Recent Discoveries**:
• Exoplanets (plantes outside our solar system)
• Black holes and gravitational waves
• Dark matter and dark energy
• Evidence of water on Mars and moons of Jupiter/Saturn`;
    }
    
    if (topicLower.includes('world war') || topicLower.includes('history')) {
      return `📚 **About History**:

Understanding history helps us learn from past events and their impact on the present.

**Major Historical Periods**:
• Ancient civilizations (Egypt, Greece, Rome, China, India)
• Medieval period (Middle Ages)
• Renaissance and Enlightenment
• Industrial Revolution
• Modern era (20th-21st centuries)

**Key Themes**:
• Rise and fall of empires
• Technological advancement
• Social and political movements
• Cultural exchange and trade
• Wars and conflicts`;
    }
    
    if (topicLower.includes('health') || topicLower.includes('medicine') || topicLower.includes('covid')) {
      return `🏥 **About Health & Medicine**:

Modern medicine and healthcare focus on preventing, diagnosing, and treating diseases.

**Medical Fields**:
• Cardiology (heart), Neurology (brain), Oncology (cancer)
• Pediatrics (children), Geriatrics (elderly)
• Psychiatry (mental health), Surgery
• Preventive medicine and public health

**Recent Advances**:
• Gene therapy and personalized medicine
• Telemedicine and digital health
• Immunotherapy and targeted treatments
• Vaccine development and disease prevention`;
    }
    
    return `📋 **About "${topic}"**:

I understand you're asking about ${topic}. This is an interesting topic that covers various aspects and applications.

**What I can help with**:
• Provide general information and context
• Direct you to authoritative sources
• Help you search for specific details
• Find current news and developments

**For comprehensive information**, I recommend accessing current sources since topics evolve rapidly with new developments and research.`;
  }

  private extractTopicFromCommand(command: string): string {
    let cleaned = command
      .replace(/^(what|who|where|when|why|how|which|tell me about|explain|describe|define)\s+/i, '')
      .replace(/^(is|are|was|were|do|does|did|can|could|would|should|will)\s+/i, '')
      .replace(/\s+(about|information|details|facts|history|meaning|definition)\s*/i, ' ')
      .replace(/\?$/, '')
      .trim();
    
    if (command.toLowerCase().startsWith('what is')) {
      cleaned = command.replace(/^what is\s+/i, '').replace(/\?$/, '').trim();
    }
    
    if (command.toLowerCase().includes('tell me about')) {
      cleaned = command.replace(/.*tell me about\s+/i, '').replace(/\?$/, '').trim();
    }
    
    return cleaned || 'this topic';
  }

  private processComplexAction(command: string): CommandResult {
    if (command.includes('youtube') || (command.includes('play') || command.includes('search')) && (command.includes('song') || command.includes('music'))) {
      return this.processYouTubeAction(command);
    }
    
    if (command.includes('spotify') && (command.includes('play') || command.includes('search'))) {
      return this.processSpotifyAction(command);
    }
    
    if (command.includes('google') && (command.includes('search') || command.includes('for'))) {
      return this.processGoogleSearch(command);
    }
    
    if (command.includes('amazon') && (command.includes('search') || command.includes('buy') || command.includes('find'))) {
      return this.processAmazonAction(command);
    }
    
    if (command.includes('gmail') && (command.includes('send') || command.includes('compose') || command.includes('email'))) {
      return this.processGmailAction(command);
    }
    
    if (command.includes('search for') || command.includes('search about') || command.includes('look for')) {
      return this.processGenericSearch(command);
    }
    
    return { success: false, message: "" };
  }
  
  private processYouTubeAction(command: string): CommandResult {
    let searchQuery = '';
    let isPlayCommand = false;

    // Updated regex to handle more variations
    const playMatch = command.match(/(?:play|search|look for)(?:\s+(?:for|on))?\s+(.+)(?:\s+on\s+youtube)?/i);
    if (playMatch && !command.includes('open youtube')) {
        searchQuery = playMatch[1].trim();
        isPlayCommand = command.includes('play');
    } else {
        const simpleMatch = command.match(/youtube\s+(.+)/i);
        if (simpleMatch) {
            searchQuery = simpleMatch[1].trim();
            isPlayCommand = true; 
        }
    }

    const isOpenOnly = command.includes('open youtube') && !searchQuery;

    if (!searchQuery && !isOpenOnly) {
      return { success: false, message: "Please specify what to play or search for on YouTube." };
    }

    const steps: CommandStep[] = [];
    
    steps.push({
      type: 'navigate',
      target: 'https://www.youtube.com',
      description: 'Opening YouTube'
    });
    
    steps.push({
      type: 'wait',
      value: '2000',
      description: 'Waiting for page to load'
    });
    
    if (searchQuery) {
        // Updated search bar selector based on current findings
        steps.push({
            type: 'search',
            target: '#search-input #search', 
            value: searchQuery,
            description: `Searching for "${searchQuery}"`
        });
        
        steps.push({
            type: 'key',
            value: 'Enter',
            description: 'Pressing Enter to search'
        });
        
        steps.push({
            type: 'wait',
            value: '3000',
            description: 'Waiting for search results'
        });
    }
    
    if (isPlayCommand && searchQuery) {
        // Updated selector for the first video link
        steps.push({
            type: 'click',
            target: 'ytd-video-renderer a#video-title', 
            description: 'Playing first video result'
        });
    }
    
    let message = `Opening YouTube`;
    if (searchQuery) {
        message += ` and searching for "${searchQuery}"`;
    }
    if (isPlayCommand) {
        message += ` and playing the first result`;
    }
    
    return {
      success: true,
      message: message,
      action: 'complex_action',
      url: 'https://www.youtube.com',
      steps: steps
    };
  }

  private processSpotifyAction(command: string): CommandResult {
    let searchQuery = '';
    const playMatch = command.match(/(?:open\s+spotify\s+and\s+play|play\s+on\s+spotify|spotify\s+play)\s+(.+)/);
    if (playMatch) {
      searchQuery = playMatch[1].trim();
    }
    
    if (searchQuery) {
      const steps: CommandStep[] = [
        {
          type: 'navigate',
          target: 'https://open.spotify.com',
          description: 'Opening Spotify Web Player'
        },
        {
          type: 'wait',
          value: '3000',
          description: 'Waiting for page to load'
        },
        {
          type: 'search',
          target: 'input[data-testid="search-input"]',
          value: searchQuery,
          description: `Searching for "${searchQuery}"`
        },
        {
          type: 'wait',
          value: '2000',
          description: 'Waiting for search results'
        },
        {
          type: 'click',
          target: 'button[data-testid="play-button"]',
          description: 'Playing first result'
        }
      ];
      
      return {
        success: true,
        message: `Opening Spotify and playing "${searchQuery}"`,
        action: 'complex_action',
        url: 'https://open.spotify.com',
        steps: steps
      };
    }
    
    return { success: false, message: "Please specify what to play on Spotify" };
  }
  
  private processAmazonAction(command: string): CommandResult {
    let searchQuery = '';
    
    const searchMatch = command.match(/(?:amazon\s+search\s+for|search\s+amazon\s+for|find\s+on\s+amazon|buy\s+on\s+amazon|search\s+for|find)\s+(.+)/i);
    
    if (searchMatch) {
      searchQuery = searchMatch[1].trim();
    } else if (command.includes('amazon')) {
      return {
        success: true,
        message: 'Opening Amazon',
        action: 'open_website',
        url: 'https://www.amazon.com',
        steps: [{ type: 'navigate', target: 'https://www.amazon.com', description: 'Opening Amazon' }]
      };
    }
    
    if (searchQuery) {
      const steps: CommandStep[] = [
        {
          type: 'navigate',
          target: 'https://www.amazon.com',
          description: 'Opening Amazon'
        },
        {
          type: 'wait',
          value: '2000',
          description: 'Waiting for page to load'
        },
        {
          type: 'search',
          target: 'input[id="twotabsearchtextbox"]',
          value: searchQuery,
          description: `Searching for "${searchQuery}"`
        },
        {
          type: 'click',
          target: 'input[id="nav-search-submit-button"]',
          description: 'Clicking search button'
        }
      ];
      
      return {
        success: true,
        message: `Searching Amazon for "${searchQuery}"`,
        action: 'complex_action',
        url: 'https://www.amazon.com',
        steps: steps
      };
    }
    
    return { success: false, message: "Please specify what to search for on Amazon" };
  }
  
  private processGoogleSearch(command: string): CommandResult {
    let searchQuery = '';
    
    const searchMatch = command.match(/(?:google\s+search\s+for|search\s+google\s+for|google\s+for|search\s+for)\s+(.+)/);
    if (searchMatch) {
      searchQuery = searchMatch[1].trim();
    }
    
    if (searchQuery) {
      const steps: CommandStep[] = [
        {
          type: 'navigate',
          target: 'https://www.google.com',
          description: 'Opening Google'
        },
        {
          type: 'wait',
          value: '2000',
          description: 'Waiting for page to load'
        },
        {
          type: 'search',
          target: 'textarea[name="q"]', // Updated Google search bar selector
          value: searchQuery,
          description: `Searching for "${searchQuery}"`
        },
        {
          type: 'key',
          value: 'Enter',
          description: 'Pressing Enter to search'
        }
      ];
      
      return {
        success: true,
        message: `Searching Google for "${searchQuery}"`,
        action: 'complex_action',
        url: 'https://www.google.com',
        steps: steps
      };
    }
    
    return { success: false, message: "Please specify what to search for on Google" };
  }
  
  private processGmailAction(command: string): CommandResult {
    if (command.includes('compose') || command.includes('send') || command.includes('email')) {
      const steps: CommandStep[] = [
        {
          type: 'navigate',
          target: 'https://mail.google.com',
          description: 'Opening Gmail'
        },
        {
          type: 'wait',
          value: '3000',
          description: 'Waiting for Gmail to load'
        },
        {
          type: 'click',
          target: 'div[role="button"][gh="cm"]',
          description: 'Clicking compose button'
        }
      ];
      
      return {
        success: true,
        message: 'Opening Gmail and starting to compose an email',
        action: 'complex_action',
        url: 'https://mail.google.com',
        steps: steps
      };
    }
    
    return { success: false, message: "Please specify what to do in Gmail" };
  }

  private processOpenCommand(command: string): CommandResult {
    const match = command.match(/open\s+(.+)/);
    if (match) {
      const website = match[1].trim();
      return this.findWebsite(website);
    }
    return { success: false, message: "Please specify which website to open" };
  }

  private processGoToCommand(command: string): CommandResult {
    const match = command.match(/go\s+to\s+(.+)/);
    if (match) {
      const website = match[1].trim();
      return this.findWebsite(website);
    }
    return { success: false, message: "Please specify which website to go to" };
  }

  private processNavigateCommand(command: string): CommandResult {
    const match = command.match(/navigate\s+to\s+(.+)/);
    if (match) {
      const website = match[1].trim();
      return this.findWebsite(website);
    }
    return { success: false, message: "Please specify which website to navigate to" };
  }

  private processVisitCommand(command: string): CommandResult {
    const match = command.match(/visit\s+(.+)/);
    if (match) {
      const website = match[1].trim();
      return this.findWebsite(website);
    }
    return { success: false, message: "Please specify which website to visit" };
  }

  private processDirectWebsiteCommand(command: string): CommandResult {
    const result = this.findWebsite(command);
    if (result.success) {
      return {
        ...result,
        message: `Opening ${result.url}`,
        action: 'open_website',
      };
    }
    return { success: false, message: "I couldn't understand that command. Try saying 'open [website]' or 'go to [website]'" };
  }

  public getSupportedWebsites(): string[] {
    return Object.keys(this.websiteMap);
  }

  addWebsite(name: string, url: string): void {
    this.websiteMap[name.toLowerCase()] = url;
  }

  private generateFollowUpSuggestions(taskResults: TaskResult[]): string[] {
    const suggestions: string[] = [];
    const completedTasks = taskResults.filter(t => t.status === 'completed');
    
    for (const task of completedTasks) {
      const { result } = task;
      
      if (result.action === 'open_website') {
        if (result.url?.includes('youtube')) {
          suggestions.push('Search YouTube for specific content');
          suggestions.push('Open Spotify for music');
        } else if (result.url?.includes('google')) {
          suggestions.push('Search for trending topics');
          suggestions.push('Open Google News for latest updates');
        } else if (result.url?.includes('github')) {
          suggestions.push('Search for specific repositories');
          suggestions.push('Visit Stack Overflow for coding help');
        } else if (result.url?.includes('gmail')) {
          suggestions.push('Open Google Calendar');
          suggestions.push('Search for specific emails');
        }
      } else if (result.action === 'information_request') {
        const topic = this.extractTopicFromResult(result.information || '');
        if (topic) {
          suggestions.push(`Search Google for latest ${topic} news`);
          suggestions.push(`Find ${topic} tutorials on YouTube`);
          suggestions.push(`Open ${topic} Wikipedia page`);
        }
      } else if (result.action === 'complex_action') {
        suggestions.push('Open related websites');
        suggestions.push('Search for additional information');
      }
    }
    
    if (completedTasks.length > 0) {
      suggestions.push('Open productivity tools like Trello or Notion');
      suggestions.push('Check social media updates');
      suggestions.push('Get weather or news updates');
    }
    
    return Array.from(new Set(suggestions)).slice(0, 5);
  }
  
  private processGenericSearch(command: string): CommandResult {
    let searchQuery = '';
    
    const searchForMatch = command.match(/search\s+for\s+(.+)/);
    if (searchForMatch) {
      searchQuery = searchForMatch[1].trim();
    }
    
    const searchAboutMatch = command.match(/search\s+about\s+(.+)/);
    if (searchAboutMatch) {
      searchQuery = searchAboutMatch[1].trim();
    }
    
    const lookForMatch = command.match(/look\s+for\s+(.+)/);
    if (lookForMatch) {
      searchQuery = lookForMatch[1].trim();
    }
    
    if (searchQuery) {
      const steps: CommandStep[] = [
        {
          type: 'navigate',
          target: 'https://www.google.com',
          description: 'Opening Google'
        },
        {
          type: 'wait',
          value: '2000',
          description: 'Waiting for page to load'
        },
        {
          type: 'search',
          target: 'textarea[name="q"]',
          value: searchQuery,
          description: `Searching for "${searchQuery}"`
        },
        {
          type: 'key',
          value: 'Enter',
          description: 'Pressing Enter to search'
        }
      ];
      
      return {
        success: true,
        message: `Searching Google for "${searchQuery}"`,
        action: 'complex_action',
        url: 'https://www.google.com',
        steps: steps
      };
    }
    
    return { success: false, message: "Could not extract search query" };
  }
  
  private findWebsite(websiteName: string): CommandResult {
    const normalizedName = websiteName.toLowerCase().trim();

    const urlRegex = new RegExp('^(https?://)?([\\da-z.-]+)\\.([a-z.]{2,6})([/\\w .-]+)*(\\?.*)?$');
    if (urlRegex.test(normalizedName)) {
      let url = normalizedName;
      if (!url.startsWith('http')) {
        url = `https://${url}`;
      }
      return {
        success: true,
        message: `Opening URL: ${url}`,
        action: 'open_website',
        url: url
      };
    }
    
    if (this.websiteMap[normalizedName]) {
      return {
        success: true,
        message: `Opening ${normalizedName}`,
        action: 'open_website',
        url: this.websiteMap[normalizedName]
      };
    }
    
    for (const [key, url] of Object.entries(this.websiteMap)) {
      if (normalizedName.includes(key) || key.includes(normalizedName)) {
        return {
          success: true,
          message: `Opening ${key}`,
          action: 'open_website',
          url: url
        };
      }
    }
    
    if (normalizedName.length > 0) {
      const constructedUrl = `https://www.${normalizedName.replace(/\s+/g, '')}.com`;
      return {
        success: true,
        message: `Attempting to open ${normalizedName}`,
        action: 'open_website',
        url: constructedUrl
      };
    }

    return { 
      success: false, 
      message: `I couldn't find a website for "${websiteName}". Try being more specific or say "open [website name]".` 
    };
  }
  
  private extractTopicFromResult(information: string): string | null {
    const topicMatch = information.match(/\*\*About ([^*]+)\*\*/);
    if (topicMatch) {
      return topicMatch[1].toLowerCase();
    }
    
    const patterns = [
      /asking about "([^"]+)"/,
      /information about ([^.]+)/,
      /details about ([^.]+)/
    ];
    
    for (const pattern of patterns) {
      const match = information.match(pattern);
      if (match) {
        return match[1].toLowerCase();
      }
    }
    
    return null;
  }
}

export const voiceCommandProcessor = new VoiceCommandProcessor();
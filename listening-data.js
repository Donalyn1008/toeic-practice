window.LISTENING_DATA = (() => {
  const q = (number, part, prompt, options, extra = "", pageImage = "") => ({
    number,
    part,
    prompt,
    options,
    extra,
    pageImage,
    answer: null,
    explanation: ""
  });

  const part1 = [
    q(1, "Part 1", "Look at picture 1 and choose the statement that best describes it.", ["A", "B", "C", "D"], "", "test1_assets/listening_part1_page_01.png"),
    q(2, "Part 1", "Look at picture 2 and choose the statement that best describes it.", ["A", "B", "C", "D"], "", "test1_assets/listening_part1_page_01.png"),
    q(3, "Part 1", "Look at picture 3 and choose the statement that best describes it.", ["A", "B", "C", "D"], "", "test1_assets/listening_part1_page_02.png"),
    q(4, "Part 1", "Look at picture 4 and choose the statement that best describes it.", ["A", "B", "C", "D"], "", "test1_assets/listening_part1_page_02.png"),
    q(5, "Part 1", "Look at picture 5 and choose the statement that best describes it.", ["A", "B", "C", "D"], "", "test1_assets/listening_part1_page_02.png"),
    q(6, "Part 1", "Look at picture 6 and choose the statement that best describes it.", ["A", "B", "C", "D"], "", "test1_assets/listening_part1_page_02.png")
  ];

  const part2 = Array.from({ length: 25 }, (_, i) =>
    q(i + 7, "Part 2", "Listen to the question or statement and select the best response.", ["A", "B", "C"])
  );

  const part3 = [
    q(32, "Part 3", "Where most likely does the man work?", ["At a repair shop", "At a bank", "At a theater", "At a law firm"]),
    q(33, "Part 3", "What does the man say he can do?", ["Upgrade a device", "Recover some data", "Extend business hours", "Install some software"]),
    q(34, "Part 3", "What does the man ask the woman to do?", ["Enter a password", "Return on another day", "E-mail more information", "Pay a fee"]),
    q(35, "Part 3", "What did the man do yesterday?", ["He visited a local store.", "He went to a popular restaurant.", "He watched a television show.", "He made a reservation."]),
    q(36, "Part 3", "What does the woman suggest the man do?", ["Pick up a flyer from a stack", "Purchase some seasoning", "Try some free samples", "Place an online order"]),
    q(37, "Part 3", "What problem does the woman mention?", ["An item is unavailable.", "A sale has ended.", "A machine was damaged.", "A store will close early."]),
    q(38, "Part 3", "Who most likely are the speakers?", ["Newspaper reporters", "Interior decorators", "Restaurant owners", "Product designers"]),
    q(39, "Part 3", "What does the woman mean when she says, \"You can just leave it on my desk\"?", ["She has read a document already.", "She will perform a task later.", "She is able to attend an event.", "She needs to assemble an appliance."]),
    q(40, "Part 3", "What will the man most likely do next?", ["Speak with a coworker", "Prepare a receipt", "Evaluate some plans", "Sign a contract"]),
    q(41, "Part 3", "What is the woman concerned about?", ["The appearance of an area", "The size of a building", "The location of a display", "The color of a business card"]),
    q(42, "Part 3", "What do the men want to change?", ["Decorations", "Furniture", "Equipment", "Plants"]),
    q(43, "Part 3", "What does the woman offer to do?", ["Discuss a budget with clients", "Work on additional shifts", "Collect some tools", "Search for some items"]),
    q(44, "Part 3", "What department does the man most likely work in?", ["Sales", "Marketing", "Customer service", "Human resources"]),
    q(45, "Part 3", "What information does the man ask for?", ["A school name", "A date of birth", "A transaction amount", "An account number"]),
    q(46, "Part 3", "What does the man instruct the woman to do?", ["Change a password", "Reply to an e-mail", "Download a file", "Go to a branch"]),
    q(47, "Part 3", "What did the man make a proposal about?", ["Leave requests", "Staff bonuses", "Corporate vehicles", "Company phones"]),
    q(48, "Part 3", "What does the woman mean when she says, \"We discussed that on Friday\"?", ["She has a question about a topic.", "She is frustrated by a delay.", "She is prepared for a task.", "She has already given her opinion."]),
    q(49, "Part 3", "What will the woman most likely do next?", ["Distribute some handouts", "Contact a senior executive", "Organize a training session", "Put away some equipment"]),
    q(50, "Part 3", "What are the speakers mainly discussing?", ["A business trip", "An investment strategy", "Some presentation material", "Some customer feedback"]),
    q(51, "Part 3", "What is mentioned about the Bendale branch?", ["It will host an event.", "It has been understaffed.", "It did not provide some data.", "It may be closing."]),
    q(52, "Part 3", "What will the man probably do before 11 A.M.?", ["Book a conference room", "Send an e-mail", "Meet a store manager", "Fix a photocopier"]),
    q(53, "Part 3", "What type of event is being planned?", ["An award ceremony", "A retirement party", "A musical concert", "A business conference"]),
    q(54, "Part 3", "What does the woman ask about?", ["The address of a hotel", "The date of an occasion", "The capacity of a venue", "The name of a guest"]),
    q(55, "Part 3", "What will be available at no additional charge?", ["A customized menu", "A valet service", "An audio system", "A professional photographer"]),
    q(56, "Part 3", "What is the conversation mainly about?", ["A record error", "An overtime schedule", "A staff shortage", "A policy change"]),
    q(57, "Part 3", "What did the man do on June 5?", ["He attended a workshop.", "He met with a client.", "He visited a doctor.", "He went to the airport."]),
    q(58, "Part 3", "What does the woman ask the man to do?", ["Complete a form", "Talk to a coworker", "Print an itinerary", "Transport some merchandise"]),
    q(59, "Part 3", "What is the conversation mainly about?", ["A travel budget", "A convention topic", "A gathering date", "An event location"]),
    q(60, "Part 3", "What did Jeremiah recently do?", ["He gave a keynote speech.", "He met with an ecologist.", "He made a reservation.", "He sent out a memo."]),
    q(61, "Part 3", "Why does the woman apologize?", ["She did not book the ticket.", "She gave the wrong information.", "She did not recognize some colleagues.", "She did not arrange transportation."]),
    q(62, "Part 3", "What will most likely happen next week?", ["A work space will be repainted.", "A storage area will be cleaned.", "Some equipment will be installed.", "Some computers will be updated."], "Graphic: Floor plan shows Storage Area, Room 301, Room 302, Elevators, Room 303, Room 304, and Conference Room."),
    q(63, "Part 3", "Look at the graphic. Which room will the woman use on Monday?", ["Room 301", "Room 302", "Room 303", "Room 304"], "Graphic: Floor plan shows Storage Area, Room 301, Room 302, Elevators, Room 303, Room 304, and Conference Room."),
    q(64, "Part 3", "What is mentioned about Mr. Hobbs?", ["He joined another firm.", "He decided to take a vacation.", "He arranged a client meeting.", "He transferred to a different branch."]),
    q(65, "Part 3", "Where do the speakers work?", ["At a jewelry shop", "At a restaurant", "At a travel agency", "At a clothing company"], "Graphic: Sales Volume by Branch Location. Miami 45%, Denver 30%, Philadelphia 20%, Austin 5%."),
    q(66, "Part 3", "Look at the graphic. Which branch will be expanded?", ["Miami", "Denver", "Philadelphia", "Austin"], "Graphic: Sales Volume by Branch Location. Miami 45%, Denver 30%, Philadelphia 20%, Austin 5%."),
    q(67, "Part 3", "What will the man most likely do this afternoon?", ["Create a report", "Tour a convention hall", "Evaluate some applicants", "Listen to some examples"], "Graphic: Sales Volume by Branch Location. Miami 45%, Denver 30%, Philadelphia 20%, Austin 5%."),
    q(68, "Part 3", "Look at the graphic. Whose information is incorrect?", ["Anne Harris", "Javier Marquez", "Beth Adams", "Dave Lee"], "Graphic: Service Schedule. Anne Harris - 16 Holly Street; Javier Marquez - 120 Shire Road; Beth Adams - 85 Prince Road; Dave Lee - 72 Cape Street."),
    q(69, "Part 3", "What does the man suggest?", ["Rescheduling an appointment", "Replacing a part", "Providing a refund", "Notifying a supervisor"], "Graphic: Service Schedule. Anne Harris - 16 Holly Street; Javier Marquez - 120 Shire Road; Beth Adams - 85 Prince Road; Dave Lee - 72 Cape Street."),
    q(70, "Part 3", "According to the woman, what will a customer receive?", ["A newsletter", "A confirmation code", "A coupon", "A free service"], "Graphic: Service Schedule. Anne Harris - 16 Holly Street; Javier Marquez - 120 Shire Road; Beth Adams - 85 Prince Road; Dave Lee - 72 Cape Street.")
  ];

  const part4 = [
    q(71, "Part 4", "What is the speaker mostly discussing?", ["A customer complaint", "Product reviews", "A company policy", "Sales strategies"]),
    q(72, "Part 4", "What will be provided to the listeners?", ["Name tags", "Employee manuals", "Clothing items", "Gift cards"]),
    q(73, "Part 4", "What will happen over the next two weeks?", ["Job interviews will be conducted.", "Training workshops will be held.", "Customer feedback will be collected.", "Marketing data will be reviewed."]),
    q(74, "Part 4", "Who most likely are the listeners?", ["Restaurant customers", "Event attendees", "Airline passengers", "Resort guests"]),
    q(75, "Part 4", "What is located on the second floor?", ["A dining facility", "A rental shop", "A ticket booth", "A lounge area"]),
    q(76, "Part 4", "What are some listeners asked to do?", ["Sign up for an activity", "Provide a description", "Submit a proof of purchase", "Show a photo identification"]),
    q(77, "Part 4", "Where does the speaker most likely work?", ["At a supermarket", "At a hospital", "At a graphic design company", "At an art gallery"]),
    q(78, "Part 4", "Why is the speaker concerned?", ["A client has not contacted him.", "A deadline has not been confirmed.", "A package was not sent to him.", "A flight has been delayed."]),
    q(79, "Part 4", "Why does the speaker say, \"I don't need anything else\"?", ["He is ready to begin an assignment.", "He is unable to reply to an e-mail.", "He is excited about an event.", "He is satisfied with a product."]),
    q(80, "Part 4", "What can the software program be used for?", ["Finding locations", "Filling out forms", "Editing photographs", "Sending messages"]),
    q(81, "Part 4", "What is an advantage of the program?", ["It is valid for multiple years.", "It provides online assistance.", "It ensures quick service.", "It is updated regularly."]),
    q(82, "Part 4", "What can the listeners do by February 15?", ["Watch an online demonstration", "Download a trial version", "Get a discount", "Extend a warranty"]),
    q(83, "Part 4", "Who most likely is the speaker?", ["An event planner", "A store owner", "A tour guide", "A local artist"]),
    q(84, "Part 4", "What are the listeners not allowed to do?", ["Take photographs", "Eat food", "Touch exhibits", "Make noise"]),
    q(85, "Part 4", "According to the speaker, what will take place in the afternoon?", ["A scheduled cleaning", "A fund-raising event", "An art lesson", "An exhibit opening"]),
    q(86, "Part 4", "Who is Maria Lopez?", ["A writer", "A public official", "An athlete", "A teacher"]),
    q(87, "Part 4", "Why were funds donated?", ["To buy some materials", "To organize some classes", "To pay for a promotional campaign", "To create a community park"]),
    q(88, "Part 4", "What does the speaker mean when she says, \"but there is a lot of work to be done on this facility\"?", ["A proposal may not get approved.", "A crew may not be large enough.", "A budget may have to be increased.", "A project may take more time."]),
    q(89, "Part 4", "Where is the speech most likely being given?", ["At an awards ceremony", "At a trade fair", "At a company party", "At a sports competition"]),
    q(90, "Part 4", "What does the speaker say about the Havana branch?", ["It will hire additional employees.", "It has received positive feedback.", "It will be sold to another company.", "It was featured on a television program."]),
    q(91, "Part 4", "What will probably happen next?", ["A worker will give a speech.", "Certificates will be distributed.", "A decision will be announced.", "Serving staff will enter a room."]),
    q(92, "Part 4", "According to the speaker, what will start next Monday?", ["A renovation project", "A board meeting", "A city tour", "A government inspection"]),
    q(93, "Part 4", "What does the speaker mean when she says, \"There will be signs\"?", ["Attractions will be easy to access.", "Facilities will be available for use.", "Visitors can be registered in advance.", "Employees will be able to recognize areas."]),
    q(94, "Part 4", "What should the listeners do if they have any questions?", ["Stop by a lobby desk", "Check a map", "E-mail a manager", "Call a team"]),
    q(95, "Part 4", "Where is the talk most likely being given?", ["In a manufacturing facility", "In a convention booth", "In a travel agency", "In a private residence"], "Graphic: Product features. SwiftSimple: no checked features. SwiftRelax: heating function. SwiftPlus: touch-screen panel. SwiftLux: heating function and touch-screen panel."),
    q(96, "Part 4", "Look at the graphic. Which product is the speaker introducing?", ["SwiftSimple", "SwiftRelax", "SwiftPlus", "SwiftLux"], "Graphic: Product features. SwiftSimple: no checked features. SwiftRelax: heating function. SwiftPlus: touch-screen panel. SwiftLux: heating function and touch-screen panel."),
    q(97, "Part 4", "What will some listeners probably do next?", ["Visit a Web site", "Exit a venue", "Place an order", "Form a line"], "Graphic: Product features. SwiftSimple: no checked features. SwiftRelax: heating function. SwiftPlus: touch-screen panel. SwiftLux: heating function and touch-screen panel."),
    q(98, "Part 4", "According to the speaker, what did the listener do this morning?", ["He printed a document.", "He made an inquiry.", "He went to an office.", "He requested a refund."], "Graphic: Main Street Supermarket Summer Sale. From July 5 to August 15, all seasonal fruits will be 25 percent off. Visit us at 20 Elm Street."),
    q(99, "Part 4", "Look at the graphic. What information will be changed?", ["5", "15", "25", "20"], "Graphic: Main Street Supermarket Summer Sale. From July 5 to August 15, all seasonal fruits will be 25 percent off. Visit us at 20 Elm Street."),
    q(100, "Part 4", "What does the speaker encourage the listener to do?", ["Return a phone call", "Use a free service", "Pay an additional fee", "Sign a card"], "Graphic: Main Street Supermarket Summer Sale. From July 5 to August 15, all seasonal fruits will be 25 percent off. Visit us at 20 Elm Street.")
  ];

  return {
    audio: "listening_audio.mp3",
    questions: [...part1, ...part2, ...part3, ...part4]
  };
})();

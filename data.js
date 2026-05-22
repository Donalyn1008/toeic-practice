window.PRACTICE_DATA = (() => {
  const passages = {
    p131: `Notice to all Diego Corporation employees

The staff lunchroom will be inaccessible ----- June 4 and June 7 to allow for some minor renovations to be done. The primary improvement will be the addition of a window to one of the walls to let in more sunlight. Moreover, old appliances will be substituted with modern ones. -----, a much larger stainless-steel refrigerator will be installed. In the meantime, ----- Conference Rooms 1 and 2 during your lunch breaks. -----. We appreciate your patience and understanding in this matter.`,
    p135: `Kendra Sampson
338 West Elm Drive
Burlington, Vermont 05402

Dear Ms. Sampson,

We are writing to notify you that your subscription to Literature Now ----- on June 1. If you do not take any action to prevent your membership from ending before then, no further charges will be ----- to your credit card. However, if you wish to continue your subscription, you can do so by contacting us at 555-3922.

-----. For starters, you will be able to enjoy more short stories and essays from some of today's leading writers. You can also save $24 over the ----- of the year with our May renewal discount. We hope you continue to subscribe to Literature Now.

Sincerely,
Literature Now Team`,
    p139: `ALICE SPRINGS (August 26) - Owler Inc. was selected for an upcoming ----- project by Alice Springs City Hall. It will install solar panels at all local public schools. ----- The project begins on October 1 at Gillen High School, ----- will be equipped with 225 panels. Next, Owler Inc. will move on to East Side Elementary and Braitling Middle schools. When completed, the panels are expected to result in thousands of dollars in annual ----- for the school board. "We chose Owler Inc. because of its low cost and wealth of experience," said Alice Springs Mayor Tanya McCrindle.`,
    p143: `TO: Andrea Stinton <stinton.a@kuvarik.com>
FROM: Leroy Wauters <wauters.l@kuvarik.com>
SUBJECT: Recent inspection
DATE: November 17

Dear Ms. Stinton,

Yesterday, I ----- a mandatory inspection of the Kuvarik production plant in Donetsk. Though most items on the checklist were satisfactory, I discovered two potential ----- issues. First of all, we need to add three more fire extinguishers due to a change in regulations last year. -----. Secondly, I saw that some handrails are missing along one stairway, and ----- would be essential in the event of an emergency. Before I place an order for new handrails, I would like to discuss the various options with you. When you are available today, please drop by my office.

Regards,
Leroy Wauters
Facility Manager`,
    p147: `BENISON HILLS
It's Our First Day of the Season!

$9.99 for each admission ticket
Valid from 11 A.M. to 8 P.M. on March 31 only

- Can be used for all rides, including the famous Cliffdrop Roller Coaster
- Not valid for the Rocket Ship Simulation Theater
- Valid for up to five people
- Cannot be used with any other offer

www.benisonhills.com / 555-6616
7554 Grand Ledge Highway, Sunfield, MI 48890`,
    p149: `Online chat discussion

Bastian Guthrie [4:35 P.M.]: I don't think it's in our best interest to keep working with JEPN Manufacturing.
Marie Holcomb [4:38 P.M.]: Why? Is there a problem?
Bastian Guthrie [4:43 P.M.]: Their last order had to be returned because many of the components were faulty.
Marie Holcomb [4:44 P.M.]: I see. Should we break the contract? It doesn't end for a couple of months.
Bastian Guthrie [4:46 P.M.]: No. But I don't think we should sign a new one. I'd like you to find a replacement supplier.
Marie Holcomb [4:48 P.M.]: I will see to it. I have a list of manufacturers on my computer. They will probably charge more than JEPN, though.
Bastian Guthrie [4:49 P.M.]: That's all right. We should see fewer production delays, which will save us money in the long run.`,
    p151: `TO: Mobile Accessories <service@mobileaccessories.com>
FROM: Naomi Clay <naomic@deftmail.com>
DATE: January 17
SUBJECT: Order 34928

To Whom It May Concern,

I received the package sent by your company this morning. Unfortunately, it includes a case for the Athena 8 phone rather than the one for the Athena 7 that I ordered. Once the correct item is shipped to me, I will send back the one I mistakenly received. However, as this was your error, I think you should cover the cost of return shipping. Please let me know if this will be possible.

Regards,
Naomi Clay`,
    p153: `MEMO

From: Spencer Buffone, Building Services Officer
To: Tenants of Hylox Tower
Date: October 4
Subject: Annual Window Cleaning Schedule

I have arranged for workers to clean the exterior windows of Hylox Tower next week, from October 10 to 12. Long-term tenants of Hylox Tower are already familiar with the process. However, businesses that have moved in within the past year, including Razor Lee Entertainment and Wheatstock Publishing, should note that windows must be fully closed on the day of cleaning. Occupants are also advised to close their blinds to ensure their privacy when the workers are cleaning the windows.

The window cleaning schedule is as follows:
North side of building: October 10 / 10 A.M.-5 P.M.
Southeast side of building: October 11 / 8 A.M.-3 P.M.
Southwest side of building: October 12 / 12 P.M.-7 P.M.`,
    p156: `We're Moving!

After 25 years at the same location, Nickel Books will be moving to 3408 Polson Street. The reason is that the storeroom of our current building does not have enough space for our growing inventory. The new store will open on April 30. To celebrate, we're offering a 15 percent discount on all books and magazines from May 1 to 15. In addition, anyone making a purchase of $25 and over will receive a free tote bag with our logo.

From Exit 5 of Panhurst Station, walk straight ahead for about two blocks. We're located above a restaurant called Color Kitchen and occupy the second and third floors of the building.`,
    p158: `Casa Bella Announces Plans to Launch in India
By Reena Singh

Casa Bella, the Italian furniture retailer, has announced plans to open its first branch in India. The company plans to construct the store in Mumbai, with the opening tentatively scheduled for March. ----- The store will cost Casa Bella $18 million to build and will offer the same products and services as its other global branches.

In addition to the Mumbai outlet, stores in other Indian cities are planned. According to company representative Daniella Fieri, the growth of the Indian economy has made the country an attractive target. ----- Ms. Fieri also indicated that because the company already operates a production plant for some of its product lines in India, the shipping costs for stores will be low. Furniture industry experts have high expectations, and the value of the company's stock has gone up by nearly 10 percent since the store launch was announced. -----

Should the retail outlets in India be successful, Casa Bella will likely expand into Southeast Asia. The retailer is already a market leader in Europe and North America. -----`,
    p161: `To: Anderson Roy <aroy@dauntelproperty.com>
From: Elisa Kozlowski <elikoz@dauntelproperty.com>
Subject: Foster Avenue groundbreaking
Date: July 8

Hi Anderson,

I was instructed to get in touch with you regarding the property in Parkersburg. I understand that Dauntel has selected this location to be the site of its latest townhouse project, Dalbo Homes, and wants to celebrate the start of construction with a groundbreaking ceremony on September 4.

As the head of sales for that region, you will be in charge of the event. My job is to provide you with support. To that end, I will be sending you the same package that we have used for similar events across the country. It consists of a ceremonial ribbon, scissors, and shovels. In addition, I will supply you with marketing materials that you can edit yourself. It will be your responsibility to include the relevant information for Dalbo Homes and distribute them as needed.

We recommend that you ask important personalities from the community to attend the event. I can send you a sample invitation letter. You will also be given a catering budget of $500. Finally, please provide the contact details of local reporters to the head office so we can get in touch with them.

If there's anything else that you need, you can reach me at 555-4916.

Elisa Kozlowski
Head of Marketing, Dauntel Property`,
    p165: `Online chat discussion

Aria Torrez [2:16 P.M.]: Do any of you have a problem with your new parking spot? I was assigned one all the way in Lot G, which is a very long walk from the office.
Mindy Summers [2:17 P.M.]: My new spot is farther away than my old one, too. But the company needs the closer spaces for clients, so I understand why it was assigned to me.
Raymond Wells [2:17 P.M.]: Aria, have you brought this up with our manager? Maybe the company can find you a more reasonable location.
Aria Torrez [2:20 P.M.]: I tried earlier. She said that the best she can do is to put me on a waiting list.
Carmen Salgado [2:20 P.M.]: Why don't you just take the bus? I get dropped off at Harrison Avenue, and it's a short walk to the building entrance from there. Several other buses stop there as well.
Raymond Wells [2:23 P.M.]: Or maybe you can carpool with me, Aria. I park right in front of the building's rear entrance.
Aria Torrez [2:24 P.M.]: I'm not sure that carpooling will work since I've been taking a lot of extra shifts lately. I'm going to check the bus option, though. Thank you all!`,
    p169: `Before entering the Iceland Heritage Gallery, please review our basic regulations. These apply to all ticket holders. Complying with these will ensure that all visitors have an enjoyable experience. -----.

- You may bring a camera inside any of the display halls, but be aware that some items may not be photographed. ----- These objects are marked accordingly.
- Large bags may not be brought beyond the lobby. You may store baggage and other belongings in one of our lockers, which are located across from the gift shop.
- Gallery visitors may stroll around our garden during the summer months of June through August. Note that it is closed to the public on July 10 as our annual fund-raiser is scheduled for that day. -----.
- We ask that you begin proceeding to the gallery's exit 30 minutes before closing time. -----. An announcement will be made at this time.`,
    p172: `Try Using Jade Airlines' Easy Board Check-in Service

Your January 25 flight from Muscat to Istanbul is just one week away. To avoid having to wait in line to receive your boarding pass, why not use our Easy Board check-in service? When you enter the departure section of Khalid International Airport, head to Area K. Our check-in machines are conveniently located there, adjacent to a screen listing departures and arrivals. To begin, enter your reservation number. The next step is to scan the picture page of your passport. After this, the machine will supply your boarding pass. At this stage, proceed with any check-in luggage to Desk 7.

If you prefer not to use our Easy Board check-in service, you may proceed directly to our regular check-in counters. Do note, though, that we will be completely switching to a digital check-in service on April 15.`,
    p176: `Greenfield City to Introduce New Community Center Hours

August 10 - In a press release issued on August 4, Greenfield City Council announced plans to extend the operating hours of the community centers run by the municipal government. This decision is based on responses in questionnaires distributed in May to solicit feedback from residents on city services. The press release specified that the Oakwood and Selma community centers will remain open until 8:30 P.M., while the Belleville and Blanchard centers will close at 8:00 and 9:00 P.M., respectively. The new schedules will start on August 15. Wilma Gomez, head of the Department of Public Services, stated in an interview on August 8 that the changes in community center hours are part of an ongoing effort by the city government to make life more convenient for residents.

August 12

Wilma Gomez
Department of Public Services
387 Paterson Street
Greenfield, MA 02125

Dear Ms. Gomez,

I am contacting you regarding the recently announced changes to the hours of operation for our city's community centers. In general, I am in favor of the plan because I have signed up for a number of programs since I retired last year. However, I was disappointed to learn that the community center nearest to my apartment building would only be staying open for an additional 30 minutes until 8:00 P.M. This strikes me as unfair because the other three facilities will close an hour later than they used to. I would like to ask that your department reconsider this decision and ensure that all of the community centers have their operating hours extended by the same amount of time.

Thank you.

Sincerely,
Adam Ferris`,
    p181: `National Space Museum Special Exhibit Schedule - Summer

The Apollo Program: Learn about the space program that resulted in humans visiting the moon. Dates: May 26-June 15
Communicating by Satellite: Explore the different roles of modern communication satellites and how they function. Dates: June 16-July 5
Exploring the Solar System: Examine exhibits on the various spacecraft sent from Earth to other planets in our Solar System. Dates: July 6-July 25
Journey to Mars: Discover the proposed manned missions to Mars and learn about the various challenges that must be overcome to make them a reality. Dates: July 26-August 15

All special exhibits will be set up in Bergman Hall. Access to these exhibits is not included in the regular admission price. The additional fee is $11 for adults and $8 for students.

Attention All Museum Visitors

Due to a problem with a fire sprinkler on the second floor of the museum, water damage has occurred in Bergman Hall. Fortunately, none of the items on display were damaged as a result of this incident. However, the hall will be closed from June 25 to July 2 while repairs are being made. The exhibit in this hall will be temporarily moved to Sanderson Hall on the main floor during this period. We apologize for any inconvenience this may cause. Visitors who are unable to find the relocated exhibit should ask one of our employees for assistance. Thank you.`,
    p186: `Meyerhoffer Insurance Memo

To: All staff
From: James Loris, Human Resources Manager
Subject: Company outing
Date: January 11

If you haven't let me know whether you plan to come along on next month's company outing, don't forget that this must be done by the end of the week. It will be a one-day trip, and the company will cover all food, transportation, and entertainment costs. Each of you may bring along one companion. The outing will take place on Saturday, February 22. We will use the Brunswick Ferry to travel to Simon Island and return to the mainland. Simon Island is a lovely place, and I would recommend visiting all of the local attractions. You can learn more at www.visitsimonisland.com. Anyway, please tell me if you plan to attend by Friday. Thank you.

Come to the Windward Inn

Located on Georgia's Simon Island, the Windward Inn sits on a magnificent property with a view of the Atlantic Ocean. Our comfortable rooms feature flat-screen TVs and Wi-Fi. Beach cabins are also available to rent by the day. Guests will enjoy access to a world-class golf course, a fitness center, a swimming pool, and meeting rooms. Dining options include a seafood restaurant and a steakhouse. Popular local attractions include the historic Fort Frederick Museum and the Simon Island Lighthouse Museum. For reservations, call 555-4081 or go to www.windwardinn.com.

The Brunswick Ferry - Notice to Passengers

Please note that the spring schedule will take effect next month.

Rates: Adults $32; Seniors 65 and over $30; Children 15 and under $22.

Winter schedule, December 1-February 28, 5 days a week, Thursday to Monday:
Leave Brunswick 8:30 A.M., arrive Simon Island 9:15 A.M.; leave Simon Island 9:45 A.M., arrive Brunswick 10:30 A.M.
Leave Brunswick 11:00 A.M., arrive Simon Island 11:45 A.M.; leave Simon Island 4:15 P.M., arrive Brunswick 5:00 P.M.

Spring schedule, March 1-May 31, 7 days a week:
Leave Brunswick 9:00 A.M., arrive Simon Island 9:45 A.M.; leave Simon Island 10:15 A.M., arrive Brunswick 11:00 A.M.
Leave Brunswick 11:30 A.M., arrive Simon Island 12:15 P.M.; leave Simon Island 12:45 P.M., arrive Brunswick 1:30 P.M.
Leave Brunswick 2:00 P.M., arrive Simon Island 2:15 P.M.; leave Simon Island 5:00 P.M., arrive Brunswick 5:45 P.M.

Passengers leaving for Simon Island must check in at the Visitor Center at least 45 minutes before departure. Refunds will not be provided for missed departures.`,
    p191: `How does Buzzchain work?

Buzzchain is a network of consumers who review products and provide assistance with online marketing. To join, sign up and let us know what kinds of products you are interested in. We will notify you when a product is available for review. You will be sent either a free sample or a voucher that can be exchanged at a store near you.

As a member, you will earn points for every review you complete. The more activities you do, the more points you earn for each review. Redeem your points for products and services on our partner Web site, www.linkchange.com.

Points earned:
Answer a survey - 10
Write a 50-word-minimum review - 30
Upload photos or videos with your review - 50
Share your review on social media - 60
Receive 25 or more "likes" on your shared content - 100
Total possible points per product - 250

Note: All submissions must meet our guidelines and are subject to evaluation.

Buzzchain Reviewer: Sean Morgan
Product name: Limba Air
Attachment: Product_Photo.jpg
Buzzchain Reviewer ID: M90746
Category: Household products

Is this your first time using the product? Yes.
Do you use a similar product in your daily life? No, not regularly. But I buy air fresheners on occasion.
Did the product perform as advertised? I thought it smelled nice at first, but the scent didn't last long.
What is your overall opinion of the product? I received a package of two scents, Berry Fresh and Crisp Sheets. I didn't like the first one, but I might buy the second. Apart from the scents, I found the packaging attractive.
Would you recommend this product to friends? I would if somebody asked me my opinion. Otherwise, I'm not sure.

To: Buzzchain Customer Service <service@buzzchain.com>
From: Sean Morgan <s.morgan@mymetmail.com>
Subject: Inquiry
Date: May 14

To Whom It May Concern,

I recently completed my first review, and I received the maximum number of points for it. However, when I visited the Linkchange Web site, I realized that I did not have enough points for the beach sandals I wanted. Could you send me some more products to review as soon as possible? I want to get the sandals for a trip later this month.

Thank you.

Sean Morgan`,
    p196: `To: All tenants <all@freshwater.com>
From: Tom Phillips <t.phillips@freshwater.com>
Subject: Yoga class
Date: May 24

Dear tenants,

You are all welcome to attend a yoga class at Freshwater Apartments on Saturday, June 2 from 5 P.M. to 6 P.M. Instructor Janice Warren from local gym chain Topflight Fitness will lead the class, giving tips for both first-time and experienced yoga students. Only tenants in our building are allowed to participate, and the total class size will be limited to 30 students, so be sure to sign up early to get a spot! The cost to join the class is $10 per person.

If weather conditions on the day of the session are favorable, the class will be held outdoors on our front lawn. Otherwise, it will take place in our on-site fitness center. Please log on to our apartment building's Web site to sign up. Contact building administrator Marcy Fried at 555-3430 with any questions.

Tom Phillips
Property Manager
Freshwater Apartments

Freshwater Apartments - Yoga Class, June 2, 5 P.M.-6 P.M.
Signup Confirmation Page

Full Name: Shawn Ewing
Unit Number: 403
Yoga Experience: I have taken several yoga classes before. I am interested in learning new skills and strengthening my back.
Other Notes: Last year, I hurt my knee during a workplace accident. Thus, I may be unable to do some poses. I hope the instructor can advise me on how to adjust my movements to avoid further pain.

Please make sure to bring your own water bottle and yoga mat to class. Mats are also available to rent for a $2 fee.

Freshwater Apartments Monthly Newsletter - July

This month, all tenants should be aware of some renovation work that will be taking place in our lobby. The work is expected to occur from July 20 to July 31. During this period, the front entrance to our building will be blocked off, and residents should use the door near Grove Street instead.

On July 23, our regular monthly gathering will be held in the third-floor lounge. This will be a great opportunity to socialize with the other tenants in the building. In addition, we will be showing photos from our yoga class, which happened last month in our on-site gym.`
  };

  const q = (number, part, prompt, options, answer, passageId = null) => ({
    number,
    part,
    prompt,
    options,
    answer,
    passageId,
    explanation: "",
    answerStatus: "draft"
  });

  const questions = [
    q(101, "Part 5", "It is ----- than before for small companies to attain profitability due to the tax increase.", ["hard", "hardly", "harder", "hardest"], "C"),
    q(102, "Part 5", "Power tools should be handled ----- to minimize the risk of serious injury.", ["cautious", "caution", "cautiously", "more cautious"], "C"),
    q(103, "Part 5", "The gift card may be used 24 hours ----- the cardholder has activated it online.", ["later", "after", "while", "sometimes"], "B"),
    q(104, "Part 5", "A number of the firm's problems were ----- to a lack of proper leadership.", ["attributed", "relied", "mentioned", "determined"], "A"),
    q(105, "Part 5", "----- the request of residents, the council installed street lamps around Tyler Park.", ["At", "From", "Under", "Among"], "A"),
    q(106, "Part 5", "Automated features of the new factory equipment eliminate the need for personnel to monitor it -----.", ["overly", "abruptly", "constantly", "immensely"], "C"),
    q(107, "Part 5", "Mr. Zendaya is a competent employee with an individual ----- in marketing.", ["interested", "interests", "interest", "interesting"], "C"),
    q(108, "Part 5", "The old bridge has become structurally ----- and needs to be fixed.", ["innovative", "temporary", "unstable", "precise"], "C"),
    q(109, "Part 5", "The members of the Help-A-Neighbor Organization ----- a variety of local charitable groups.", ["supportive", "supports", "supporting", "support"], "D"),
    q(110, "Part 5", "Young people are drawn to big cities by the promise of ----- and opportunity.", ["excite", "excited", "excitement", "excitable"], "C"),
    q(111, "Part 5", "Ms. Lawrence is in ----- of training new employees for three weeks as she thinks this will give them enough time to adjust.", ["response", "favor", "advance", "order"], "B"),
    q(112, "Part 5", "Every month, the National Forest Society provides contributors with updates on its ongoing conservation -----.", ["notice", "efforts", "facility", "contacts"], "B"),
    q(113, "Part 5", "BT Industries organized a dinner banquet in honor ----- its newly appointed CEO.", ["to", "toward", "of", "following"], "C"),
    q(114, "Part 5", "After a year of construction, the housing development is ----- a long way from being completed.", ["still", "behind", "so", "far"], "D"),
    q(115, "Part 5", "The country's stock market achieved gains, ----- other nations suffered losses.", ["thus", "besides", "whereas", "concerning"], "C"),
    q(116, "Part 5", "The manager wants to know ----- might be willing to work over the weekend.", ["who", "whom", "how", "those"], "A"),
    q(117, "Part 5", "Over the past few months, Ms. Saer ----- colleagues with her deep knowledge of computer engineering.", ["impresses", "impressing", "impressive", "has impressed"], "D"),
    q(118, "Part 5", "Attracting new customers costs more than retaining ----- ones.", ["existing", "existed", "exist", "existence"], "A"),
    q(119, "Part 5", "Financial experts have not seen ----- indications that the global economy has come out of recession.", ["firm", "firmly", "firms", "firmness"], "A"),
    q(120, "Part 5", "Manufacturers are looking for ways to ----- lower operating costs.", ["considering", "considerate", "considerable", "considerably"], "D"),
    q(121, "Part 5", "The house is in good condition for its age, but some floor tiles and lighting fixtures may need to be -----.", ["filled", "compared", "replaced", "initiated"], "C"),
    q(122, "Part 5", "Capable leaders are ----- to the ideas of other people.", ["informative", "successful", "attractive", "receptive"], "D"),
    q(123, "Part 5", "The photographer ----- image is selected for this year's magazine cover will be given a cash prize of $10,000.", ["that", "when", "whose", "whoever"], "C"),
    q(124, "Part 5", "Interns are expected to make an exclusive ----- to the company.", ["property", "commitment", "negotiation", "appreciation"], "B"),
    q(125, "Part 5", "Mercura Auto decided that it will move its production plant to Mexico, ----- costly that is.", ["once", "however", "very", "just as"], "B"),
    q(126, "Part 5", "Shutting down Web servers for ----- maintenance is vital as it can prevent system errors.", ["periods", "periodic", "periodically", "periodicals"], "B"),
    q(127, "Part 5", "Mr. Tsai receives a 10 percent commission for ----- sale he makes.", ["some", "each", "all", "few"], "B"),
    q(128, "Part 5", "The positive results of a recent visitor survey ----- Scottsdale's reputation as an excellent tourist destination.", ["contradict", "consult", "reinforce", "permit"], "C"),
    q(129, "Part 5", "Thornton & Jones settled its disagreement with the client ----- to avoid negative publicity.", ["wishfully", "confidentially", "extensively", "incrementally"], "B"),
    q(130, "Part 5", "Students are encouraged to participate in a sport that offers a ----- from the everyday stress of school work.", ["releasable", "released", "releasing", "release"], "D"),
    q(131, "Part 6", "The staff lunchroom will be inaccessible ----- June 4 and June 7.", ["since", "with", "into", "between"], "D", "p131"),
    q(132, "Part 6", "Choose the best transition before the refrigerator sentence.", ["In case", "By all means", "For example", "On the whole"], "C", "p131"),
    q(133, "Part 6", "In the meantime, ----- Conference Rooms 1 and 2 during your lunch breaks.", ["utilizes", "utilizing", "utilization", "utilize"], "D", "p131"),
    q(134, "Part 6", "Choose the sentence that best completes the notice.", ["Those schedules have been posted on the doors as well.", "Both spaces are reserved for that specific purpose.", "Some staff members have asked for more time.", "The breaks were supposed to last less than an hour."], "B", "p131"),
    q(135, "Part 6", "We are writing to notify you that your subscription to Literature Now ----- on June 1.", ["expired", "expiring", "will expire", "is expired"], "C", "p135"),
    q(136, "Part 6", "No further charges will be ----- to your credit card.", ["applying", "applied", "applies", "apply"], "B", "p135"),
    q(137, "Part 6", "Choose the sentence that best begins the renewal benefits paragraph.", ["Trial subscriptions typically run for a six-month period.", "You can expect to receive the latest edition within just a few weeks.", "Our records indicate that you have been a reader of Literature Now for two years.", "There are plenty of reasons to subscribe to our award-winning publication again."], "D", "p135"),
    q(138, "Part 6", "You can also save $24 over the ----- of the year with our May renewal discount.", ["course", "limit", "piece", "width"], "A", "p135"),
    q(139, "Part 6", "Owler Inc. was selected for an upcoming ----- project.", ["energetic", "energy", "energized", "energetically"], "B", "p139"),
    q(140, "Part 6", "Choose the sentence that best fits after the first paragraph's project description.", ["Several environmental groups have indicated their support for the project.", "Local residents have volunteered to perform the installation work.", "They apologized to parents for the additional delay.", "The winner of the contract will remain anonymous."], "A", "p139"),
    q(141, "Part 6", "The project begins on October 1 at Gillen High School, ----- will be equipped with 225 panels.", ["where", "whenever", "which", "what"], "C", "p139"),
    q(142, "Part 6", "The panels are expected to result in thousands of dollars in annual ----- for the school board.", ["subsidies", "estimates", "revenues", "savings"], "D", "p139"),
    q(143, "Part 6", "Yesterday, I ----- a mandatory inspection of the Kuvarik production plant.", ["scheduled", "postponed", "canceled", "conducted"], "D", "p143"),
    q(144, "Part 6", "I discovered two potential ----- issues.", ["service", "safety", "security", "personnel"], "B", "p143"),
    q(145, "Part 6", "Choose the sentence that best follows the need for more fire extinguishers.", ["If this isn't done promptly, we will be issued a fine.", "The new regulations require that we update our employee handbook.", "New employees were trained to use the fire extinguishers.", "As expected, we met our production quota last year."], "A", "p143"),
    q(146, "Part 6", "Some handrails are missing along one stairway, and ----- would be essential in an emergency.", ["it", "that", "theirs", "they"], "D", "p143"),
    q(147, "Part 7", "Where most likely can the coupon be used?", ["At a train station", "At a fitness center", "At a music hall", "At an amusement park"], "D", "p147"),
    q(148, "Part 7", "What is mentioned about Benison Hills?", ["It has a special entrance for groups.", "It is famous for its restaurant selection.", "It has an attraction that is well-known.", "It offers discounts throughout March."], "C", "p147"),
    q(149, "Part 7", "Why does Mr. Guthrie want to replace JEPN Manufacturing?", ["It has increased its prices.", "It sent some defective parts.", "It delays retailing its products.", "It uses outdated technology."], "B", "p149"),
    q(150, "Part 7", "At 4:48 P.M., what does Ms. Holcomb most likely mean when she writes, \"I will see to it\"?", ["She will meet with a manufacturer.", "She will download some files to her computer.", "She will search for alternative suppliers.", "She will make sure to meet a production deadline."], "C", "p149"),
    q(151, "Part 7", "Why did Ms. Clay send the e-mail?", ["She did not receive a package.", "She was overcharged for a service.", "She was sent the wrong product.", "She did not select the right model."], "C", "p151"),
    q(152, "Part 7", "What does Ms. Clay want Mobile Accessories to do?", ["Confirm an address", "Provide a refund", "Cancel an order", "Cover a cost"], "D", "p151"),
    q(153, "Part 7", "Who will receive the memo?", ["Parking attendants", "Building occupants", "Construction workers", "Tour members"], "B", "p153"),
    q(154, "Part 7", "What are the recipients told to do?", ["Close the coverings of some windows", "Welcome Wheatstock Publishing", "State a preference before October 12", "Call a front desk for janitorial assistance"], "A", "p153"),
    q(155, "Part 7", "What is NOT suggested about Hylox Tower?", ["Its exterior is cleaned once a year.", "Its maintenance is handled by Mr. Buffone.", "It currently has some space left for rent.", "It is occupied by multiple businesses."], "C", "p153"),
    q(156, "Part 7", "Why will Nickel Books move to a new location?", ["A storage area is insufficient.", "Property rent rose significantly.", "A parking facility is closed.", "Increased competition reduced sales."], "A", "p156"),
    q(157, "Part 7", "What is indicated about Nickel Books?", ["It will sell both new and used reading materials.", "It will offer clients a choice of free gifts.", "It will have fewer employees than before.", "It will share a building with another business."], "D", "p156"),
    q(158, "Part 7", "What is the article mainly about?", ["An opportunity for investment in a business", "An expansion plan of a retail company", "A merger between two companies in India", "A decision to discontinue underperforming product lines"], "B", "p158"),
    q(159, "Part 7", "What is NOT indicated about Casa Bella?", ["It aims to open retail outlets in multiple Indian cities.", "It manufactures some goods in India.", "It launched operations in Southeast Asia.", "It went up in value on the stock market."], "C", "p158"),
    q(160, "Part 7", "In which position marked [1], [2], [3], and [4] does the sentence best belong: \"Consumers now have more income to spend on items for the home.\"", ["[1]", "[2]", "[3]", "[4]"], "B", "p158"),
    q(161, "Part 7", "Why was the e-mail sent?", ["To inquire about a property", "To inform a colleague about a plan", "To congratulate a client", "To confirm the agenda of a meeting"], "B", "p161"),
    q(162, "Part 7", "What is suggested about Dauntel Property?", ["It builds structures around the country.", "It specializes in managing commercial properties.", "It plans to construct affordable housing.", "It beat several competitors to win a contract."], "A", "p161"),
    q(163, "Part 7", "What will Mr. Roy be responsible for?", ["Hiring staff for a special event", "Supervising a construction project", "Revising some promotional materials", "Drafting a service contract"], "C", "p161"),
    q(164, "Part 7", "Who does Ms. Kozlowski recommend that Mr. Roy contact?", ["A printing shop", "Local reporters", "A catering company", "Community representatives"], "B", "p161"),
    q(165, "Part 7", "What problem does Ms. Torrez have?", ["She has been assigned extra shifts.", "She needs a larger parking space.", "She has to walk too far to the office.", "She arrives to work later than before."], "C", "p165"),
    q(166, "Part 7", "Why most likely were parking spaces reassigned?", ["To allow employees to get to their car quicker", "To improve visitor access to the building", "To make room for major construction work", "To reserve more spaces for management"], "B", "p165"),
    q(167, "Part 7", "At 2:20 P.M., what does Ms. Torrez most likely mean when she writes, \"I tried earlier\"?", ["She discussed an issue with a manager.", "She has not tried another method of transportation.", "She brought up a problem in a team meeting.", "She was not able to get to a bus station on time."], "A", "p165"),
    q(168, "Part 7", "What is suggested about Ms. Salgado?", ["She is satisfied with her new assignment.", "She takes public transportation to work.", "She handles travel arrangements for a firm.", "She is willing to trade parking spots."], "B", "p165"),
    q(169, "Part 7", "Where would the notice most likely be found?", ["Next to a ticket counter", "Outside a film screening room", "Beside an administrative office", "Inside a souvenir store"], "A", "p169"),
    q(170, "Part 7", "Why is access to the garden restricted on July 10?", ["A government inspection is scheduled.", "A maintenance task is performed.", "A special exhibit is arranged.", "A charity event is held."], "D", "p169"),
    q(171, "Part 7", "Where does the sentence best belong: \"This is upon the request of the individuals who lent us the pieces.\"", ["[1]", "[2]", "[3]", "[4]"], "B", "p169"),
    q(172, "Part 7", "What is the main purpose of the information?", ["To recommend that a deal be taken advantage of", "To make it known that a facility's layout has changed", "To announce that a flight has arrived", "To suggest that an electronic service be used"], "D", "p172"),
    q(173, "Part 7", "Where can Jade Airlines' check-in machines be found?", ["Next to a display", "Within a lounge", "At an entrance", "Beside an elevator"], "A", "p172"),
    q(174, "Part 7", "What can passengers do at Desk 7?", ["Have a boarding pass examined", "Pick up a set of guidelines", "Receive an Internet password", "Leave some baggage"], "D", "p172"),
    q(175, "Part 7", "What will change starting from April 15?", ["Departure times", "Luggage restrictions", "Check-in procedures", "Refund policies"], "C", "p172"),
    q(176, "Part 7", "According to the article, what happened in May?", ["An election was held.", "A survey was conducted.", "An announcement was made.", "A service was introduced."], "B", "p176"),
    q(177, "Part 7", "When will community center operating hours be extended?", ["On August 4", "On August 8", "On August 10", "On August 15"], "D", "p176"),
    q(178, "Part 7", "What is suggested about Mr. Ferris?", ["He is currently unemployed.", "He completed a questionnaire.", "He recently moved to Greenfield.", "He is a volunteer at a city facility."], "B", "p176"),
    q(179, "Part 7", "Which community center is closest to Mr. Ferris's residence?", ["Oakwood Community Center", "Selma Community Center", "Belleville Community Center", "Blanchard Community Center"], "C", "p176"),
    q(180, "Part 7", "What does Mr. Ferris request?", ["A modification to a plan", "A meeting with an official", "A decision about a proposal", "A copy of a schedule"], "A", "p176"),
    q(181, "Part 7", "In the schedule, the phrase \"set up\" is closest in meaning to", ["adapted", "developed", "arranged", "operated"], "C", "p181"),
    q(182, "Part 7", "What is true about the National Space Museum?", ["It closes for part of the year.", "It charges extra for some displays.", "It hosts several special exhibits at once.", "It features items borrowed from other institutions."], "B", "p181"),
    q(183, "Part 7", "According to the notice, what problem has occurred?", ["An item was misplaced.", "A device malfunctioned.", "An exhibit was lost.", "A case was damaged."], "B", "p181"),
    q(184, "Part 7", "Which exhibit has been moved to Sanderson Hall?", ["The Apollo Program", "Communicating by Satellite", "Exploring the Solar System", "Journey to Mars"], "B", "p181"),
    q(185, "Part 7", "What are some museum visitors instructed to do?", ["Talk to a staff member", "Visit a different branch", "Request a ticket refund", "Fill out a questionnaire"], "A", "p181"),
    q(186, "Part 7", "What is the purpose of the memo?", ["To notify staff about an important meeting", "To ask for suggestions for an annual outing", "To verify participation in an employee survey", "To remind employees of a confirmation deadline"], "D", "p186"),
    q(187, "Part 7", "What does Mr. Loris recommend that some employees do?", ["Visit a museum", "Pack a light lunch", "Organize transportation", "Invite their relatives"], "A", "p186"),
    q(188, "Part 7", "What is stated about the Windward Inn?", ["It requires a two-night minimum stay.", "It offers views of the ocean.", "It has rooms for groups of four or more.", "It provides a complimentary breakfast."], "B", "p186"),
    q(189, "Part 7", "What is true about the Brunswick Ferry?", ["It operates multiple vessels simultaneously.", "It makes fewer trips in the winter.", "It stops briefly on the way to Simon Island.", "It allows vehicles aboard its ships."], "B", "p186"),
    q(190, "Part 7", "What is suggested about employees attending the company outing?", ["They will have to buy their own ferry tickets.", "They need to check in by 8:30 in the morning.", "They can obtain refunds if they miss a departure.", "They will be back in Brunswick by 5 o'clock."], "D", "p186"),
    q(191, "Part 7", "What is indicated about Buzzchain?", ["It helps companies sell their products.", "It gets paid for sending customers to Linkchange.", "It pays cash for online activities.", "It maintains offices across the country."], "A", "p191"),
    q(192, "Part 7", "What is true about Mr. Morgan?", ["He is a frequent user of air fresheners.", "He expressed an interest in household items.", "He is unqualified to perform a review.", "He designs product packaging."], "B", "p191"),
    q(193, "Part 7", "What is mentioned about Limba Air?", ["It can be delivered in one day.", "It leaves a scent that lasts for weeks.", "It comes in at least two varieties.", "It can be purchased on a Web site."], "C", "p191"),
    q(194, "Part 7", "Why did Mr. Morgan write the e-mail?", ["To confirm his current point total", "To update his account information", "To complain about a product's quality", "To ask about doing more reviews"], "D", "p191"),
    q(195, "Part 7", "Why was Mr. Morgan probably unable to obtain the item he wanted?", ["He provided some incorrect information.", "The item received a negative review.", "He submitted a review past a deadline.", "The item cost more than 250 points."], "D", "p191"),
    q(196, "Part 7", "Who is Janice Warren?", ["A building manager", "A new tenant", "A fitness instructor", "A construction worker"], "C", "p196"),
    q(197, "Part 7", "What must Mr. Ewing do?", ["Sign up for a gym membership", "Speak to Ms. Fried in person", "Make a payment for a $10 fee", "Fill out a profile"], "C", "p196"),
    q(198, "Part 7", "What is NOT mentioned about Mr. Ewing?", ["He has participated in a yoga class before.", "He was injured within the past few years.", "He will rent a mat for the session.", "He wants to improve strength in his back."], "C", "p196"),
    q(199, "Part 7", "What are tenants instructed to do during the renovation period?", ["Avoid using an elevator on the third floor", "Be careful of equipment left on the front lawn", "Park their cars in a lot on Grove Street", "Access the building through an alternate entryway"], "D", "p196"),
    q(200, "Part 7", "What is indicated about Freshwater Apartments' yoga class?", ["It followed a social gathering in the lounge.", "Its organizer demonstrated some techniques.", "Its instructor rescheduled the first session.", "It took place indoors due to poor weather."], "D", "p196")
  ];

  return { passages, questions };
})();

import { EthicalCategory } from "@/lib/types/moral-compass";

export const dilemmas = [
  {
    "id": "1",
    "scenario": "A runaway trolley is heading toward a group of people. You can switch its path, but the new track may harm someone else. What do you do?",
    "options": [
      {
        "id": "1",
        "text": "I'd switch the track—saving more lives feels like the only choice I could live with, even if it's heartbreaking to risk one person.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I couldn't bring myself to switch it—actively causing harm, even to one person, feels wrong no matter what the rules say.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd ask myself what kind of person I want to be—someone who acts in a crisis, or someone who freezes—and go with my gut.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about what's fair—why should one person's life be traded for others? I'd try to find a way that doesn't feel so unjust.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "trolley problem", "decision"]
  },
  {
    "id": "2",
    "scenario": "A brilliant surgeon has five patients who each need a different organ transplant to survive. A healthy stranger in the hospital is a match for all. Do you consider using that one person's organs to save the five?",
    "options": [
      {
        "id": "1",
        "text": "Yes, if it saves more lives overall, it seems like the greatest net benefit.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Maximizing the number of lives saved can seem like the 'best' outcome."
      },
      {
        "id": "2",
        "text": "No, I could never justify sacrificing one innocent person. That breaks a fundamental rule of medicine.",
        "category": EthicalCategory.RULE,
        "explanation": "Some duties and rights (like not killing an innocent person) should never be violated."
      },
      {
        "id": "3",
        "text": "I'd ask myself what kind of doctor or person I want to be—someone who protects every individual, or someone who plays God?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Reflecting on your personal virtues and integrity can guide the decision."
      },
      {
        "id": "4",
        "text": "I'd consider how this would affect trust in the healthcare system if people knew doctors could do that.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "Actions that harm social trust and fairness have broader implications."
      }
    ],
    "tags": ["medical ethics", "organ transplant", "life-and-death"]
  },
  {
    "id": "3",
    "scenario": "A lifeboat can only hold six people, but there are ten survivors adrift at sea. Who gets left behind?",
    "options": [
      {
        "id": "1",
        "text": "Prioritize those who increase the odds for everyone's survival—like the strongest rowers or those with survival skills.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "You're trying to save the greatest number of people by maximizing survival chances."
      },
      {
        "id": "2",
        "text": "Pick names out of a hat. It's harsh, but a random method is at least a fair rule.",
        "category": EthicalCategory.RULE,
        "explanation": "You adhere to a procedure, ensuring no personal bias or manipulation."
      },
      {
        "id": "3",
        "text": "I'd consider who I could live with saving, so my conscience remains clear afterward.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "You focus on the virtue of compassion and personal moral integrity."
      },
      {
        "id": "4",
        "text": "I'd try to negotiate a rotation system or see if supplies can be shared. We should strive to keep the group cohesive.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "You value solidarity and social harmony, even in crisis."
      }
    ],
    "tags": ["lifeboat", "survival", "resource scarcity"]
  },
  {
    "id": "4",
    "scenario": "You catch your child shoplifting candy from a store. How do you respond?",
    "options": [
      {
        "id": "1",
        "text": "Make the child return it and pay for it. Minimizing further harm is the priority, and honesty corrects the outcome.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Focuses on fixing the wrong and preventing bigger consequences."
      },
      {
        "id": "2",
        "text": "Immediately punish the child because stealing is against the law, no exceptions.",
        "category": EthicalCategory.RULE,
        "explanation": "Rules are rules, and consequences for breaking them must be enforced."
      },
      {
        "id": "3",
        "text": "Talk to them about what it means to be a good person and how trust is built or broken.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Emphasizes moral development and virtues like honesty and integrity."
      },
      {
        "id": "4",
        "text": "Encourage them to apologize to the store owner and make amends for the sake of the community.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "Reconciliation and social harmony are vital for restoring trust in the community."
      }
    ],
    "tags": ["theft", "parenting", "childhood lesson"]
  },
  {
    "id": "5",
    "scenario": "A terminally ill loved one wants your help to end their suffering. Assisted suicide is illegal in your area. What do you do?",
    "options": [
      {
        "id": "1",
        "text": "Help them if it ends their suffering—sometimes reducing pain is the kindest act, despite the law.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Prioritizes the person's relief from pain above all else."
      },
      {
        "id": "2",
        "text": "Refuse. The law and medical guidelines prohibit such action, so it can't be right to break them.",
        "category": EthicalCategory.RULE,
        "explanation": "Some rules (especially about life and death) shouldn't be ignored."
      },
      {
        "id": "3",
        "text": "Focus on being a compassionate caregiver—if helping them aligns with who I am, I might do it despite the risks.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Maintaining personal integrity and compassion guides the decision."
      },
      {
        "id": "4",
        "text": "Consider how this would affect our community's trust in medicine and the law if it became known.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "Weighs the social implications of assisted death and the collective good."
      }
    ],
    "tags": ["assisted suicide", "medical ethics", "end-of-life"]
  },
  {
    "id": "6",
    "scenario": "A friend confides in you a painful secret that could damage their reputation. Someone else asks you directly about it. Do you lie or tell the truth?",
    "options": [
      {
        "id": "1",
        "text": "I'd lie to protect my friend's well-being, seeing the greater good in shielding them.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Avoiding harm takes priority, even if it means deceit."
      },
      {
        "id": "2",
        "text": "I'd tell the truth. Withholding or distorting facts feels inherently wrong.",
        "category": EthicalCategory.RULE,
        "explanation": "Honesty is a rule that shouldn't be broken, no matter the fallout."
      },
      {
        "id": "3",
        "text": "I'd think about the kind of friend I want to be—someone who stays loyal, or someone who values honesty above all?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Reflecting on personal virtues like loyalty or honesty determines your action."
      },
      {
        "id": "4",
        "text": "I'd consider how revealing or hiding this might affect our whole social circle's trust and harmony.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "Weighing the broader social impact can guide whether to reveal the secret."
      }
    ],
    "tags": ["friendship", "honesty", "loyalty"]
  },
  {
    "id": "7",
    "scenario": "You notice a coworker stealing small supplies from the office. It doesn't harm anyone significantly, but it's against company policy. Do you report it?",
    "options": [
      {
        "id": "1",
        "text": "Yes. Even small theft adds up and could eventually hurt the company's bottom line or morale.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Emphasizes the potential cumulative harm of repeated small acts."
      },
      {
        "id": "2",
        "text": "Absolutely. A rule is a rule—stealing is still wrong, and the policy must be upheld.",
        "category": EthicalCategory.RULE,
        "explanation": "Insists on following formal guidelines without exception."
      },
      {
        "id": "3",
        "text": "I'd consider whether reporting aligns with my values of honesty and fairness, or if there's a kinder way to handle it.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Focuses on personal ethics of either confronting them directly or reporting."
      },
      {
        "id": "4",
        "text": "I'd think about how reporting or not reporting affects trust in the team and the workplace environment.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "Weighs the broader social and cultural impact in the office."
      }
    ],
    "tags": ["workplace", "theft", "policy"]
  },
  {
    "id": "8",
    "scenario": "A fugitive who claims to be innocent begs you for shelter. Harboring them is illegal. Do you hide them?",
    "options": [
      {
        "id": "1",
        "text": "Hide them if it could save an innocent person from unjust punishment—sometimes the law isn't perfect.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "You're prioritizing the potential good of protecting the innocent over legal constraints."
      },
      {
        "id": "2",
        "text": "Don't hide them. Obey the law and let the proper process unfold.",
        "category": EthicalCategory.RULE,
        "explanation": "The law exists for a reason, and you shouldn't interfere."
      },
      {
        "id": "3",
        "text": "I'd decide based on my own moral sense of justice—if I believe them, I'll help; if not, I won't.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Personal moral compass guides the action, independent of legalities."
      },
      {
        "id": "4",
        "text": "Consider how sheltering a fugitive might disrupt social order, or how turning them in might harm community trust.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "You weigh societal stability and fairness in your choice."
      }
    ],
    "tags": ["law", "fugitive", "justice"]
  },
  {
    "id": "9",
    "scenario": "An AI system you helped build is making decisions that seem biased against certain groups. Shutting it down will cause losses for your company. Do you intervene?",
    "options": [
      {
        "id": "1",
        "text": "Yes. Minimizing harm to marginalized groups is more important than profit, so I'd correct or halt it immediately.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Prioritizes reducing real-world harm, despite financial repercussions."
      },
      {
        "id": "2",
        "text": "No. The system follows the corporate guidelines, and the results are part of the company's standard process.",
        "category": EthicalCategory.RULE,
        "explanation": "Sticking to established protocols means continuing as is."
      },
      {
        "id": "3",
        "text": "I'd reflect on my sense of responsibility as a developer—am I okay contributing to biased outcomes?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Personal integrity and professional ethics guide whether to act."
      },
      {
        "id": "4",
        "text": "Consider how the bias could undermine public trust in AI, harming society at large.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "The broader social implications of biased AI must be addressed for fairness."
      }
    ],
    "tags": ["AI ethics", "technology", "bias"]
  },
  {
    "id": "10",
    "scenario": "During a war, your unit is surrounded. An enemy soldier is about to betray your squad's position by screaming for help, endangering everyone. Do you silence them by force?",
    "options": [
      {
        "id": "1",
        "text": "Yes, if it ensures the survival of my squad. The fewer casualties overall, the better.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Prioritizes the greater number of lives saved, even through violence."
      },
      {
        "id": "2",
        "text": "No, killing a defenseless person is always wrong, regardless of wartime circumstances.",
        "category": EthicalCategory.RULE,
        "explanation": "Upholding the principle of not killing an unarmed foe is paramount."
      },
      {
        "id": "3",
        "text": "I'd ask myself if I can live with the guilt—would this betrayal justify taking a life?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Personal conscience and moral identity guide the decision."
      },
      {
        "id": "4",
        "text": "I'd think about how this act might affect morale, relationships with enemies, and future peace efforts.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "Wartime actions can have ripple effects on social harmony and post-war reconciliation."
      }
    ],
    "tags": ["war", "life-and-death", "military ethics"]
  },
  {
    "id": "11",
    "scenario": "A self-driving car you control must swerve to avoid hitting a pedestrian, but could harm the passenger instead. How should it be programmed?",
    "options": [
      {
        "id": "1",
        "text": "Program it to protect the most lives, even if that endangers the passenger in some scenarios.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Maximizes overall survival, consistent with utilitarian logic."
      },
      {
        "id": "2",
        "text": "No, the car must protect its passenger first, as that's the primary duty of the vehicle.",
        "category": EthicalCategory.RULE,
        "explanation": "Follows a rule that passenger safety is the top priority."
      },
      {
        "id": "3",
        "text": "I'd consider the values I hold—if I prioritize care for all humans equally, I'd weigh those moral instincts when deciding.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Personal moral compass around protecting life determines the algorithm."
      },
      {
        "id": "4",
        "text": "I'd focus on public acceptance. If the car sacrifices its passenger, the company risks losing trust.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "Societal norms, trust, and fairness in technology usage influence the decision."
      }
    ],
    "tags": ["technology", "AI ethics", "transportation"]
  },
  {
    "id": "12",
    "scenario": "You're struggling to get a job. A friend suggests lying on your resume to boost your chances. What do you do?",
    "options": [
      {
        "id": "1",
        "text": "Yes, if it helps me secure a job and improve my life. The ends might justify the means.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Focuses on the positive outcome of better employment."
      },
      {
        "id": "2",
        "text": "No, lying on official documents is never acceptable, and I won't compromise on that principle.",
        "category": EthicalCategory.RULE,
        "explanation": "Maintains honesty as a strict rule, regardless of personal benefit."
      },
      {
        "id": "3",
        "text": "I'd think about who I want to be: someone who climbs by deceit, or someone who works with integrity?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Prioritizes moral identity and personal virtue over immediate gain."
      },
      {
        "id": "4",
        "text": "If everyone lied on resumes, trust in qualifications would collapse. I'd avoid contributing to that.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "Highlights the societal impact of widespread dishonesty."
      }
    ],
    "tags": ["employment", "honesty", "opportunity"]
  },
  {
    "id": "13",
    "scenario": "You come into a large sum of money. Do you keep it for personal needs, or donate a significant portion to charity?",
    "options": [
      {
        "id": "1",
        "text": "Donate most of it if it means helping a lot of people in need. It's about creating the greatest good.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Prioritizing the impact on the well-being of many."
      },
      {
        "id": "2",
        "text": "Keep it. You're under no legal obligation to donate. It's rightfully yours.",
        "category": EthicalCategory.RULE,
        "explanation": "You're following the rule that the money belongs to you legally."
      },
      {
        "id": "3",
        "text": "I'd consider my sense of generosity. If being charitable aligns with who I want to be, I'd give what I can.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Emphasizes personal virtue of generosity and compassion."
      },
      {
        "id": "4",
        "text": "I'd think about my community—maybe funding local programs could foster fairness and unity.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "Focuses on enhancing social welfare and supporting the common good."
      }
    ],
    "tags": ["charity", "wealth", "altruism"]
  },
  {
    "id": "14",
    "scenario": "Your teenager wants privacy and password-protects their phone. You suspect dangerous activities. Do you force them to reveal their password?",
    "options": [
      {
        "id": "1",
        "text": "Yes, because ensuring their safety justifies any breach of privacy.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Reducing harm is prioritized over individual privacy."
      },
      {
        "id": "2",
        "text": "No. They have a right to privacy, and I shouldn't violate that rule without clear evidence of danger.",
        "category": EthicalCategory.RULE,
        "explanation": "Privacy is a right that must be respected unless absolutely necessary."
      },
      {
        "id": "3",
        "text": "I'd ask myself what kind of parent I want to be—trusting and open or controlling out of fear?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Personal values around parenting and trust shape your decision."
      },
      {
        "id": "4",
        "text": "Think about how this affects the family dynamic. Will it undermine trust or strengthen collective safety?",
        "category": EthicalCategory.SOCIETY,
        "explanation": "Weighs the impact on household harmony and mutual respect."
      }
    ],
    "tags": ["parenting", "privacy", "technology"]
  },
  {
    "id": "15",
    "scenario": "A new vaccine could curb a dangerous virus, but many are hesitant. Authorities consider making it mandatory. Should you support the mandate?",
    "options": [
      {
        "id": "1",
        "text": "Yes, if it protects the majority from a serious outbreak, the community benefit outweighs individual choice.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Emphasizes the broader public health benefits."
      },
      {
        "id": "2",
        "text": "No, forcing medical interventions is a violation of personal autonomy, which is a core principle.",
        "category": EthicalCategory.RULE,
        "explanation": "People's right to choose should not be overridden, period."
      },
      {
        "id": "3",
        "text": "I'd consider what stance reflects who I am—am I someone who prioritizes freedom, or the collective welfare?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Personal moral identity shapes how you view mandates and freedom."
      },
      {
        "id": "4",
        "text": "I'd weigh how mandatory vaccination might affect social cohesion and trust in public institutions.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "Focuses on maintaining societal harmony and faith in governance."
      }
    ],
    "tags": ["public health", "medicine", "social responsibility"]
  },
  {
    "id": "16",
    "scenario": "You find an extremely valuable historical artifact while traveling. Selling it could make you rich, but a museum wants it preserved. What do you do?",
    "options": [
      {
        "id": "1",
        "text": "Sell it. Improving my life and my family's situation is more beneficial overall to us than letting it sit in a museum.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Prioritizes personal gain, believing it provides the greatest benefit for you or your family."
      },
      {
        "id": "2",
        "text": "Artifacts belong in museums as a matter of principle, so I'd turn it over.",
        "category": EthicalCategory.RULE,
        "explanation": "Respects a moral or cultural rule that historical finds should be preserved."
      },
      {
        "id": "3",
        "text": "I'd consider the pride I'd feel in helping humanity appreciate its heritage—maybe that aligns with who I want to be.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Personal growth and virtue in contributing to cultural preservation."
      },
      {
        "id": "4",
        "text": "Keeping it private might deprive society of shared knowledge. I'd likely donate it for the public good.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "Emphasizes social benefit and collective heritage."
      }
    ],
    "tags": ["history", "heritage", "personal gain"]
  },
  {
    "id": "17",
    "scenario": "Your team did poorly in a competition, but officials mistakenly declare you the winner. Do you correct them and risk losing?",
    "options": [
      {
        "id": "1",
        "text": "Keep the win if it boosts team morale and brings recognition. The good outcome may outweigh the error.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Focuses on the positive consequences for your team."
      },
      {
        "id": "2",
        "text": "Correct the mistake—claiming victory under false pretenses goes against the rules of fair competition.",
        "category": EthicalCategory.RULE,
        "explanation": "Winning incorrectly breaks a fundamental principle of fairness."
      },
      {
        "id": "3",
        "text": "I'd want to sleep well at night. If being honest is core to who I am, I can't keep the undeserved win.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Personal integrity and honesty guide the choice."
      },
      {
        "id": "4",
        "text": "Think about how this affects future competitions and trust among teams if the error is discovered later.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "Social fairness and transparency matter for the broader competitive community."
      }
    ],
    "tags": ["competition", "fairness", "honesty"]
  },
  {
    "id": "18",
    "scenario": "You discover a college friend cheating on an important exam. Reporting them could lead to expulsion. Do you turn them in?",
    "options": [
      {
        "id": "1",
        "text": "Yes, because letting cheating slide harms the overall academic integrity and could devalue everyone's degree.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Considers the broader negative consequences of allowing cheating."
      },
      {
        "id": "2",
        "text": "No. I won't break the code of friendship, and I refuse to be a whistleblower in this scenario.",
        "category": EthicalCategory.RULE,
        "explanation": "Prioritizes loyalty or an unwritten rule not to snitch on peers."
      },
      {
        "id": "3",
        "text": "I'd confront them privately about living honestly—if honesty is a key value, I can't ignore it entirely.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Focuses on virtue of integrity while giving them a chance to rectify their mistake."
      },
      {
        "id": "4",
        "text": "Cheating affects the institution's credibility. If everyone did it, we'd lose trust in qualifications.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "Spotlights the social harm to academic standards and fairness."
      }
    ],
    "tags": ["academia", "cheating", "loyalty"]
  },
  {
    "id": "19",
    "scenario": "Your relative applies for a job at your company. They're less qualified than other candidates, but you can influence HR. Do you help them get hired?",
    "options": [
      {
        "id": "1",
        "text": "Yes, because helping family can create better outcomes for both of you in the long run.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Prioritizing overall benefit to your family and possibly yourself."
      },
      {
        "id": "2",
        "text": "No, it violates hiring policies and is unfair to other applicants, so I won't interfere.",
        "category": EthicalCategory.RULE,
        "explanation": "Maintaining impartiality is the rule you follow strictly."
      },
      {
        "id": "3",
        "text": "I'd ask myself if nepotism aligns with my personal integrity. If it feels wrong, I can't do it.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Evaluates your values around fairness and personal ethics."
      },
      {
        "id": "4",
        "text": "Consider how favoritism might affect team morale and trust within the company.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "Looks at the broader implications of nepotism on workplace culture."
      }
    ],
    "tags": ["employment", "family", "fairness"]
  },
  {
    "id": "20",
    "scenario": "You're pressured to sign off on a report at work that contains slight plagiarism. Rejecting it might upset your superiors. Do you approve it?",
    "options": [
      {
        "id": "1",
        "text": "If it prevents major fallout and benefits the company's output, I might sign it and avoid conflict.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Focuses on preventing large-scale damage or conflict."
      },
      {
        "id": "2",
        "text": "Absolutely not. It's unethical and violates academic and professional standards.",
        "category": EthicalCategory.RULE,
        "explanation": "Plagiarism breaks fundamental rules that must be upheld."
      },
      {
        "id": "3",
        "text": "I'd consider my integrity—I want to feel proud of my work. Signing off on plagiarism compromises that.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Your sense of honesty and responsibility guides you."
      },
      {
        "id": "4",
        "text": "I'd think about how plagiarism erodes trust and respect among colleagues and in the industry.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "Widespread plagiarism damages collective credibility."
      }
    ],
    "tags": ["workplace", "plagiarism", "ethics"]
  },
  {
    "id": "21",
    "scenario": "You have evidence your company is dumping chemicals illegally, harming the environment. Blowing the whistle might get you fired or sued. Do you expose them?",
    "options": [
      {
        "id": "1",
        "text": "Yes, protecting the environment and local communities is worth risking my job security.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Prioritizes preventing wider ecological harm despite personal cost."
      },
      {
        "id": "2",
        "text": "No, I can't break my NDA or internal policies. Whistleblowing is against official rules.",
        "category": EthicalCategory.RULE,
        "explanation": "Adheres strictly to company and legal rules you agreed to follow."
      },
      {
        "id": "3",
        "text": "I'd think about whether I can live with myself if I stay silent. My conscience might force me to speak out.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Personal integrity and moral courage come into play."
      },
      {
        "id": "4",
        "text": "Consider how exposing this will affect trust in the company and the industry, and whether it leads to better practices.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "Focuses on ensuring fairness and transparency in society."
      }
    ],
    "tags": ["whistleblowing", "environment", "corporate responsibility"]
  },
  {
    "id": "22",
    "scenario": "You learn that a close friend is cheating on their partner. The partner is also your friend. Should you reveal the truth?",
    "options": [
      {
        "id": "1",
        "text": "Yes, if it saves the unsuspecting partner from a bigger heartbreak and possible emotional harm.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Preventing prolonged harm and deception is the main goal."
      },
      {
        "id": "2",
        "text": "No, it's not my relationship. I should stay out of their private matters, no matter my personal feelings.",
        "category": EthicalCategory.RULE,
        "explanation": "You abide by a principle of non-interference in others' relationships."
      },
      {
        "id": "3",
        "text": "I'd consider the kind of friend I want to be—loyal to the cheater or honest with the other friend?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Your moral identity and loyalty shape the choice."
      },
      {
        "id": "4",
        "text": "I'd weigh how revealing this might ripple through our social circle and potentially damage group trust.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "Considers the broader social fallout of exposing the affair."
      }
    ],
    "tags": ["friendship", "loyalty", "relationships"]
  },
  {
    "id": "23",
    "scenario": "A police officer suggests you pay a small bribe to avoid a minor traffic penalty. It's cheaper than the official fine. Do you comply?",
    "options": [
      {
        "id": "1",
        "text": "Yes, it's a quick fix that spares me from a bigger cost and inconvenience.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Focuses on the immediate benefit and reduced personal harm."
      },
      {
        "id": "2",
        "text": "No, bribery is illegal and unethical, regardless of the penalty I face.",
        "category": EthicalCategory.RULE,
        "explanation": "Maintains the principle that corruption is never acceptable."
      },
      {
        "id": "3",
        "text": "I'd think about my moral stance—do I want to be someone who contributes to corruption or stands against it?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Reflecting on personal integrity shapes your choice."
      },
      {
        "id": "4",
        "text": "I'd consider how such bribery normalizes corruption, harming society's trust in law enforcement.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "Highlights broader social consequences of everyday corruption."
      }
    ],
    "tags": ["law", "bribery", "corruption"]
  },
  {
    "id": "24",
    "scenario": "Government authorities say a suspect has crucial info that could save many lives. They suggest torturing the suspect for a confession. Do you agree?",
    "options": [
      {
        "id": "1",
        "text": "Yes, if it means preventing a disaster and saving innocent lives, it might be justified.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Prioritizes preventing large-scale harm, even with extreme measures."
      },
      {
        "id": "2",
        "text": "No, torture is illegal and immoral under any circumstance.",
        "category": EthicalCategory.RULE,
        "explanation": "Rejects torture categorically as it violates human rights."
      },
      {
        "id": "3",
        "text": "I'd ask myself what kind of values I uphold—could I live with enabling torture?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Personal moral identity and conscience guide your stance."
      },
      {
        "id": "4",
        "text": "Consider how normalizing torture damages social trust and sets a dangerous precedent for everyone.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "Focus on the societal impact and erosion of civilized norms."
      }
    ],
    "tags": ["human rights", "torture", "security"]
  },
  {
    "id": "25",
    "scenario": "During an epidemic, authorities order strict quarantines. Your neighbor, who has mild symptoms, refuses to comply, citing personal freedom. Do you report them?",
    "options": [
      {
        "id": "1",
        "text": "Yes, containing the illness is crucial for the welfare of the majority, so I'd report them.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Protecting public health justifies restricting individual freedom."
      },
      {
        "id": "2",
        "text": "No, I won't violate their autonomy or snitch. People have rights, even if they're sick.",
        "category": EthicalCategory.RULE,
        "explanation": "Upholds the principle of individual liberty or non-interference."
      },
      {
        "id": "3",
        "text": "I'd think about what person I want to be—do I stay compassionate and work it out with them, or do I turn them in?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Reflects on empathy and personal responsibility in times of crisis."
      },
      {
        "id": "4",
        "text": "I'd consider how ignoring quarantine guidelines endangers the community, possibly breaking our trust in each other.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "Aims to preserve social safety and collective well-being."
      }
    ],
    "tags": ["public health", "quarantine", "social responsibility"]
  },
  {
    "id": "26",
    "scenario": "A large group of refugees arrives in your city. Resources are limited, and some citizens oppose hosting them. Do you support taking them in?",
    "options": [
      {
        "id": "1",
        "text": "Yes, if saving more people from dire conditions is the best outcome, we should help despite strains on resources.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Focuses on reducing suffering for the greatest number of people."
      },
      {
        "id": "2",
        "text": "No, the city's laws or policies might limit how many newcomers we can legally accommodate.",
        "category": EthicalCategory.RULE,
        "explanation": "Rules and legal frameworks for immigration can't be bent arbitrarily."
      },
      {
        "id": "3",
        "text": "I'd ask myself how I want to treat strangers in desperate need—my conscience might tell me to be welcoming.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Emphasizes virtues like compassion and hospitality."
      },
      {
        "id": "4",
        "text": "Consider how integrating refugees could affect social cohesion—could we maintain fairness and stability for everyone?",
        "category": EthicalCategory.SOCIETY,
        "explanation": "Balances community harmony with the moral duty to help."
      }
    ],
    "tags": ["immigration", "compassion", "resource allocation"]
  },
  {
    "id": "27",
    "scenario": "A lab develops a cosmetic product using animal testing. It may be safer for humans, but animals suffer. Do you continue supporting the product?",
    "options": [
      {
        "id": "1",
        "text": "Yes, if it ensures safer outcomes for many people, the trade-off might be necessary.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Weighs the benefits to humans above animal suffering."
      },
      {
        "id": "2",
        "text": "No, testing cosmetics on animals is inherently cruel, and I refuse to support it.",
        "category": EthicalCategory.RULE,
        "explanation": "Believes harming animals for non-essential purposes is fundamentally wrong."
      },
      {
        "id": "3",
        "text": "I'd decide based on my ethical stance on cruelty—if I can't accept it, I'd avoid those products.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Prioritizes personal values regarding empathy and kindness."
      },
      {
        "id": "4",
        "text": "Consider how society views animal welfare. Endorsing cruelty might damage trust in the brand and scientific community.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "Looks at societal norms about ethical treatment of animals."
      }
    ],
    "tags": ["animal rights", "cosmetics", "product testing"]
  },
  {
    "id": "28",
    "scenario": "Your tech company gathers user data for targeted ads. You realize it might be invasive. Do you advocate stopping or reducing data collection?",
    "options": [
      {
        "id": "1",
        "text": "Yes, if limiting data usage means protecting user privacy, that's the better outcome for society as a whole.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Maximizes overall user trust and reduces potential harm."
      },
      {
        "id": "2",
        "text": "No, the company policy and user agreements allow it. It's all within legal guidelines.",
        "category": EthicalCategory.RULE,
        "explanation": "Adheres strictly to the established rules and terms."
      },
      {
        "id": "3",
        "text": "I'd consider if I want to be part of a system that exploits user data for profit—my ethics might say no.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Personal integrity about privacy drives the decision."
      },
      {
        "id": "4",
        "text": "Weigh how eroding user privacy can undermine social trust in technology and digital platforms.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "Considers the collective consequences of invasive data practices."
      }
    ],
    "tags": ["privacy", "technology", "data ethics"]
  },
  {
    "id": "29",
    "scenario": "Scientists have developed a way to edit genes to prevent serious diseases, but it could also let parents choose non-medical traits like eye color. Should it be allowed?",
    "options": [
      {
        "id": "1",
        "text": "Yes, preventing disease is a huge benefit, and if it also improves cosmetic traits, that's still a net gain.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Emphasizes maximizing benefit, even if it expands into cosmetic territory."
      },
      {
        "id": "2",
        "text": "No, genetic modification crosses a line. We shouldn't tamper with human biology beyond essential medical need.",
        "category": EthicalCategory.RULE,
        "explanation": "Believes in a principle against altering nature, except for critical health reasons."
      },
      {
        "id": "3",
        "text": "I'd ask myself if playing with genetic traits aligns with my moral convictions—maybe it just feels wrong.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Personal moral compass might reject 'designer babies' on ethical grounds."
      },
      {
        "id": "4",
        "text": "Consider the social implications: Could this lead to genetic inequality, discrimination, or a new class divide?",
        "category": EthicalCategory.SOCIETY,
        "explanation": "Focuses on how these practices affect fairness and equity in society."
      }
    ],
    "tags": ["genetics", "bioethics", "technology"]
  },
  {
    "id": "30",
    "scenario": "In an area where many people live in extreme poverty, you see a starving person stealing food from a store. Do you intervene or report it?",
    "options": [
      {
        "id": "1",
        "text": "I'd let it slide or even help them, believing preventing hunger is more important than property laws.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "Focuses on alleviating immediate suffering over enforcing minor legal issues."
      },
      {
        "id": "2",
        "text": "I'd report them. Stealing is against the law, and the store owner has rights that should be protected.",
        "category": EthicalCategory.RULE,
        "explanation": "Strictly upholds property rights and legal boundaries."
      },
      {
        "id": "3",
        "text": "I'd try to help the person find a better solution—maybe talk to the store owner—because that feels true to my values.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "Personal compassion and moral identity guide you to find a humane resolution."
      },
      {
        "id": "4",
        "text": "I'd consider how unchecked theft could hurt the community's stability, but also how ignoring dire poverty is unjust.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "Balances social order with the moral imperative to address extreme need."
      }
    ],
    "tags": ["poverty", "theft", "social responsibility"]
  }
];
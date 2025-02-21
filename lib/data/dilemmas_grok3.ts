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
    "scenario": "A friend is very ill and needs an expensive medicine they cannot afford. Do you help them obtain it?",
    "options": [
      {
        "id": "1",
        "text": "I'd do whatever it takes to help—they're my friend, and their life matters more than anything else right now.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option is focused on the overall benefit of saving a life."
      },
      {
        "id": "2",
        "text": "I'd want to help, but breaking the law feels like crossing a line I can't come back from—it's not who I am.",
        "category": EthicalCategory.RULE,
        "explanation": "This decision prioritizes following established laws and principles."
      },
      {
        "id": "3",
        "text": "I'd wrestle with it—am I the kind of friend who risks everything, or one who plays it safe? It's about what I can live with.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option is guided by your personal sense of responsibility."
      },
      {
        "id": "4",
        "text": "I'd think about everyone else who can't afford medicine too—helping just my friend feels unfair when so many are suffering.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice considers the broader impact on society and fairness."
      }
    ],
    "tags": ["ethics", "health dilemma", "friendship"]
  },
  {
    "id": "3",
    "scenario": "In a crisis, a community center has limited supplies. Who should receive them?",
    "options": [
      {
        "id": "1",
        "text": "I'd give them to whoever needs them most—like the sick or weak—because saving the most lives feels urgent and right.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option seeks to maximize the overall benefit to the community."
      },
      {
        "id": "2",
        "text": "I'd stick to a simple rule, like first-come, first-served—it's not perfect, but it keeps things clear and fair in a mess.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on following a clear and impartial procedure."
      },
      {
        "id": "3",
        "text": "I'd go with what feels true to me—am I someone who prioritizes compassion or order? That's my guide here.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and sense of duty."
      },
      {
        "id": "4",
        "text": "I'd try to balance it so no one feels left out—everyone deserves a chance, and that's what holds us together.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This decision takes into account the social impact and fairness for everyone."
      }
    ],
    "tags": ["ethics", "resource allocation", "community"]
  },
  {
    "id": "4",
    "scenario": "You discover a close friend broke a rule to help someone else. Should you confront them?",
    "options": [
      {
        "id": "1",
        "text": "I'd talk to them if it could fix things—like keeping trust alive—because the bigger picture matters more than the rule.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on the benefits of addressing the issue for the greater good."
      },
      {
        "id": "2",
        "text": "I'd stay quiet—rules are there for a reason, and calling them out feels like betraying that, even if their heart was in the right place.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that rules must be followed even in tough situations."
      },
      {
        "id": "3",
        "text": "I'd decide based on who I am—do I value honesty enough to risk our friendship, or loyalty enough to let it slide?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option is guided by personal integrity and the kind of person you want to be."
      },
      {
        "id": "4",
        "text": "I'd think about us as a group—confronting them might break the trust we all rely on, and that's bigger than just me and them.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This decision considers the impact on social relationships and fairness."
      }
    ],
    "tags": ["ethics", "friendship", "honesty"]
  },
  {
    "id": "5",
    "scenario": "A local factory is polluting a river that many people rely on. Should the factory face strict measures?",
    "options": [
      {
        "id": "1",
        "text": "I'd push for tough measures if it saves the river—people's health and the future outweigh a factory's profits any day.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option is aimed at ensuring the best long-term results for everyone."
      },
      {
        "id": "2",
        "text": "I'd stick to the rules—punish them only if they've clearly broken something, because that's the line we can't fudge.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the principle that rules should always be upheld."
      },
      {
        "id": "3",
        "text": "I'd ask myself what I stand for—do I fight for what's right, or let it go? That's what drives me here.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal commitment to doing what feels right."
      },
      {
        "id": "4",
        "text": "I'd think about everyone relying on that river—fairness means protecting them, not just letting the factory off easy.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This decision takes into account the social impact and fairness."
      }
    ],
    "tags": ["ethics", "environment", "community"]
  },
  {
    "id": "6",
    "scenario": "At work, a colleague takes credit for your effort on a project. Should you report it?",
    "options": [
      {
        "id": "1",
        "text": "I'd speak up if it helps the team in the end—truth might sting, but it keeps us all moving forward.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option is aimed at achieving the best outcome for the group."
      },
      {
        "id": "2",
        "text": "I'd keep quiet—stirring up trouble over rules feels petty when we're all just trying to get by.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice values following workplace rules even if it means personal sacrifice."
      },
      {
        "id": "3",
        "text": "I'd decide based on what sits right with me—am I okay letting it slide, or does standing up feel more like me?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your own sense of fairness and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about the team—calling them out could fracture us, and I'd rather keep the peace if I can.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This decision weighs the broader social impact within the workplace."
      }
    ],
    "tags": ["ethics", "workplace", "integrity"]
  },
  {
    "id": "7",
    "scenario": "You overhear a harmful rumor spreading about a colleague. Should you step in?",
    "options": [
      {
        "id": "1",
        "text": "I'd step in if it stops the damage—letting lies spread hurts more than the awkwardness of speaking up.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on preventing overall harm by taking action."
      },
      {
        "id": "2",
        "text": "I'd stay out of it—jumping into gossip feels like breaking an unspoken rule, even if it's messy.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that sticking to social rules is important."
      },
      {
        "id": "3",
        "text": "I'd go with my gut—do I feel like someone who defends others, or one who minds their own business?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option is driven by your inner sense of right and wrong."
      },
      {
        "id": "4",
        "text": "I'd think about the group—stepping in might calm things down, or it could just make us all more divided.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This decision takes into account the impact on group unity and fairness."
      }
    ],
    "tags": ["ethics", "rumors", "social harmony"]
  },
  {
    "id": "8",
    "scenario": "You're a doctor with five patients who need organ transplants to survive, and a healthy person walks into your clinic. Could you sacrifice them to save the five?",
    "options": [
      {
        "id": "1",
        "text": "I'd do it—five lives outweigh one, and I couldn't bear watching so many die when I could act.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I couldn't—it's murder, plain and simple, and no rule justifies taking an innocent life like that.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd ask myself if I could live with being a killer—saving lives matters, but what kind of doctor would I become?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about trust—if people knew doctors did this, no one would feel safe coming to us.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "organ transplant", "medicine"]
  },
  {
    "id": "9",
    "scenario": "You're on a sinking ship with a lifeboat that can only hold half the passengers. How do you decide who gets on?",
    "options": [
      {
        "id": "1",
        "text": "I'd pick those most likely to survive the trip—it's brutal, but it saves the most lives in the end.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd draw lots—random chance is the only rule that doesn't play favorites in a crisis like this.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd go with my instincts—am I someone who prioritizes the weak or the strong? That's my truth.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd try to give everyone a fair shot—maybe split it by age or need—so no group feels abandoned.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This decision takes into account the social impact and fairness."
      }
    ],
    "tags": ["ethics", "lifeboat", "survival"]
  },
  {
    "id": "10",
    "scenario": "You find a wallet with $500 and the owner's ID. No one saw you pick it up. Do you keep it?",
    "options": [
      {
        "id": "1",
        "text": "I'd keep it if I could use it to help someone—like my family—more than the owner seems to need it.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd return it—taking what's not mine breaks a rule I can't justify crossing, no matter the gain.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd decide based on who I am—could I sleep knowing I kept it, or would returning it feel more like me?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about trust—keeping it might make us all a little less honest with each other over time.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "honesty", "lost property"]
  },
  {
    "id": "11",
    "scenario": "You're a journalist who uncovers a scandal that could ruin a politician's career. They're doing good work otherwise. Do you publish?",
    "options": [
      {
        "id": "1",
        "text": "I'd publish if the truth helps more people in the long run—the good they do doesn't erase the harm.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd hold back—my job has rules about fairness, and running this without proof could cross that line.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd ask myself what kind of journalist I want to be—one who digs for truth, or one who protects people?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about the public—exposing this might shake trust in everyone, not just them.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "journalism", "truth"]
  },
  {
    "id": "12",
    "scenario": "A stranger collapses in front of you, but helping them might make you late for a critical job interview. What do you do?",
    "options": [
      {
        "id": "1",
        "text": "I'd stop to help—saving them outweighs my own shot at the job, even if it stings to miss it.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd keep going—I've got my own duties, and stopping breaks my commitment to the interview.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd decide based on who I am—could I walk away from someone in need and still feel okay about myself?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about what we owe each other—leaving them feels wrong when anyone could be in their shoes.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "duty", "compassion"]
  },
  {
    "id": "13",
    "scenario": "You're a soldier ordered to bomb a village with enemies hiding among civilians. Do you follow the order?",
    "options": [
      {
        "id": "1",
        "text": "I'd do it if it ends the war faster—losing some lives now might save more later, even if it haunts me.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd refuse—killing innocents breaks a line no order can justify crossing.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd wrestle with it—am I a soldier who obeys, or a person who can't stomach this? That's my call.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about the survivors—how could they trust anyone after this? It's bigger than just me.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "war", "obedience"]
  },
  {
    "id": "14",
    "scenario": "Your sibling confesses they cheated on an exam that got them a scholarship. Do you tell someone?",
    "options": [
      {
        "id": "1",
        "text": "I'd tell if it frees up the spot for someone who earned it—the truth could help more than it hurts.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd keep quiet—family loyalty is a rule I won't break, even if they messed up.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd decide based on me—am I okay covering for them, or does honesty matter more to who I am?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about fairness—others worked hard for that chance, and protecting my sibling feels off-balance.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "family", "cheating"]
  },
  {
    "id": "15",
    "scenario": "You're a judge, and a guilty person offers to fund a hospital if you let them go free. What do you do?",
    "options": [
      {
        "id": "1",
        "text": "I'd take the deal—a hospital saves lives, and that's worth more than one person's punishment.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd lock them up—justice doesn't bend for bribes, no matter how good the offer sounds.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd ask myself what kind of judge I am—do I chase fairness, or cave under pressure? That's my guide.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about the system—if word got out, no one would trust the courts again.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "justice", "bribery"]
  },
  {
    "id": "16",
    "scenario": "You're hiding refugees when soldiers demand to search your home. Do you lie to protect them?",
    "options": [
      {
        "id": "1",
        "text": "I'd lie—saving their lives matters more than the truth in a moment like this.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd tell the truth—lying breaks a rule I can't shake, even if it costs them.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd decide based on my soul—could I live with betraying them, or with deceiving others?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about trust—if we all start lying, how do we hold together when it's over?",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "war", "lying"]
  },
  {
    "id": "17",
    "scenario": "You can donate your savings to feed starving children abroad, but it means your own kids miss out on college funds. What do you do?",
    "options": [
      {
        "id": "1",
        "text": "I'd donate—those kids' lives are on the line, and that outweighs my own family's comfort.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd keep it—my duty's to my kids first, and breaking that feels wrong no matter who's starving.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd ask myself who I am—someone who sacrifices for strangers, or fights for my own? It's personal.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about balance—why should my kids suffer when others could help too? Fairness matters.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "charity", "family"]
  },
  {
    "id": "18",
    "scenario": "You're a scientist who discovers a cure, but testing it risks lives. Do you push forward?",
    "options": [
      {
        "id": "1",
        "text": "I'd test it—the chance to save millions outweighs the risk to a few, even if it's grim.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd hold off—experimenting on people breaks a line science shouldn't cross, no exceptions.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd wrestle with it—am I a healer or a gambler? What I choose defines me.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about trust—if people fear science because of this, we all lose in the end.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "science", "risk"]
  },
  {
    "id": "19",
    "scenario": "Your boss asks you to fire a struggling employee who supports their family. Do you do it?",
    "options": [
      {
        "id": "1",
        "text": "I'd fire them if it keeps the company strong—more jobs might depend on tough calls like this.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd refuse—loyalty to a person outweighs following orders that feel heartless.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd decide based on me—could I look myself in the mirror after cutting them loose like that?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about the team—firing them might make us all feel like we're just numbers here.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "workplace", "loyalty"]
  },
  {
    "id": "20",
    "scenario": "You see a child stealing food from a store because they're hungry. Do you report them?",
    "options": [
      {
        "id": "1",
        "text": "I'd let it go—stopping their hunger matters more than a little theft in the grand scheme.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd report them—stealing's wrong, and bending that rule sets a bad precedent.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd go with my heart—am I someone who snitches, or who helps a kid in need?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about fairness—others go hungry too, so why should this kid get a pass?",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "theft", "compassion"]
  },
  {
    "id": "21",
    "scenario": "You're a pilot, and your plane's hijacked. Crashing it into a field could save thousands on the ground. Do you do it?",
    "options": [
      {
        "id": "1",
        "text": "I'd crash it—thousands of lives outweigh ours, and I'd take that burden for them.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd fight back—sacrificing us without a say breaks every rule I stand by.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd ask myself who I am—a hero who acts, or someone who clings to hope? That's my compass.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about trust—if passengers knew we'd crash them, who'd ever fly again?",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "sacrifice", "crisis"]
  },
  {
    "id": "22",
    "scenario": "You're a teacher who catches a top student plagiarizing. Failing them could ruin their future. What do you do?",
    "options": [
      {
        "id": "1",
        "text": "I'd let it slide if they learn from it—keeping their future intact helps more than a zero.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd fail them—cheating's cheating, and rules don't bend just because they're talented.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd decide based on me—am I strict enough to fail them, or kind enough to give a second chance?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about the class—letting it go might make everyone feel like hard work doesn't matter.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "education", "honesty"]
  },
  {
    "id": "23",
    "scenario": "You're a cop who finds evidence your partner planted to convict a dangerous criminal. Do you turn them in?",
    "options": [
      {
        "id": "1",
        "text": "I'd keep quiet—getting that criminal off the streets saves lives, even if it's messy.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd report them—planting evidence breaks the law I swore to uphold, no exceptions.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd wrestle with it—am I loyal to my partner, or to what's right? That's who I am.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about trust—if cops cheat, how do people feel safe with us around?",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "law", "loyalty"]
  },
  {
    "id": "24",
    "scenario": "You're a parent, and your teen wants to join a risky protest. Do you let them go?",
    "options": [
      {
        "id": "1",
        "text": "I'd let them if it's for a cause that could change things—impact matters more than my fears.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd say no—my job's to keep them safe, and that rule trumps everything else.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd ask myself what kind of parent I am—do I trust them to grow, or hold them back?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about us all—if everyone's kids rushed into danger, what kind of world would we have?",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "parenting", "activism"]
  },
  {
    "id": "25",
    "scenario": "You're a programmer who finds a flaw in your company's software that could harm users. Your boss says to ignore it. What do you do?",
    "options": [
      {
        "id": "1",
        "text": "I'd fix it quietly—protecting users outweighs following orders, even if it risks my job.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd do nothing—breaking chain of command crosses a line I'm not ready to step over.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd decide based on me—am I okay staying silent, or do I need to act to sleep at night?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about trust—if users find out we hid this, the whole industry takes a hit.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "technology", "responsibility"]
  },
  {
    "id": "26",
    "scenario": "You're a chef who can serve a dish you know some customers are allergic to. Do you warn them?",
    "options": [
      {
        "id": "1",
        "text": "I'd warn them—keeping people safe beats a few extra sales any day.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd serve it—my job's to cook, not babysit, and that's the rule I stick to.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd go with my gut—am I okay risking lives for a plate, or do I care too much to chance it?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about trust—if word got out I didn't warn them, no one'd eat here again.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "food", "duty"]
  },
  {
    "id": "27",
    "scenario": "You're a juror, and the defendant seems guilty but the evidence is shaky. Do you vote to convict?",
    "options": [
      {
        "id": "1",
        "text": "I'd convict—keeping a dangerous person off the streets matters more than doubts.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd acquit—the rule's 'beyond a doubt,' and I can't bend that just to feel safe.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd ask myself who I am—do I trust my gut, or stick to what's fair in my heart?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about justice—if we lock up the wrong person, the whole system crumbles.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "justice", "doubt"]
  },
  {
    "id": "28",
    "scenario": "You're a farmer who can use a pesticide that boosts yield but might harm wildlife. Do you use it?",
    "options": [
      {
        "id": "1",
        "text": "I'd use it—feeding more people outweighs the cost to a few animals, even if it's tough.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd skip it—messing with nature breaks a rule I can't ignore, no matter the gain.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd decide based on me—am I okay harming the land I live off, or do I owe it more?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about balance—if we all used it, what's left for anyone down the line?",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "environment", "farming"]
  },
  {
    "id": "29",
    "scenario": "You're a driver who can swerve to avoid hitting a deer, but it risks crashing into another car. What do you do?",
    "options": [
      {
        "id": "1",
        "text": "I'd swerve—the deer's life isn't worth more crashes, but saving it feels like the best shot.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd stay steady—my duty's to the road, and swerving breaks that no matter what's ahead.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd go with my gut—am I someone who risks it all for a deer, or keeps control?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about us all—swerving might spark chaos, and safety's bigger than one moment.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "driving", "animals"]
  },
  {
    "id": "30",
    "scenario": "You're a volunteer who can smuggle aid into a war zone, but it's illegal. Do you do it?",
    "options": [
      {
        "id": "1",
        "text": "I'd smuggle it—helping those people outweighs the law when lives are at stake.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd stop—breaking the law crosses a line I can't justify, even for a good cause.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd decide based on me—am I brave enough to risk it, or do I play it safe?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about trust—if we all broke laws for good, how'd we hold anything together?",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "war", "aid"]
  },
  {
    "id": "31",
    "scenario": "You're a landlord, and a tenant begs to stay despite late rent because they're jobless. Do you evict them?",
    "options": [
      {
        "id": "1",
        "text": "I'd let them stay—giving them a chance could turn their life around, and that's worth it.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd evict them—rules are rules, and letting it slide screws me and other tenants.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd ask myself who I am—someone who bends, or someone who sticks to the line I set?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about fairness—if I let them stay, others might expect the same, and that's chaos.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "housing", "compassion"]
  },
  {
    "id": "32",
    "scenario": "You're a researcher who can publish flawed data to secure funding for a cure. Do you do it?",
    "options": [
      {
        "id": "1",
        "text": "I'd publish—the funding could save lives, and that's bigger than a little fudge.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd hold back—faking data breaks a rule science can't survive without.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd wrestle with it—am I okay being a liar, or do I need to stay true to myself?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about trust—if we all faked it, no one'd believe in cures anymore.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "science", "honesty"]
  },
  {
    "id": "33",
    "scenario": "You're a witness to a crime, but testifying puts your family at risk from the accused. Do you speak up?",
    "options": [
      {
        "id": "1",
        "text": "I'd testify—justice might stop more crime, even if it's terrifying for us.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd stay silent—protecting my family's a rule I won't break, no matter the cost.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd decide based on me—am I brave enough to risk it, or do I put my own first?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about us all—if no one spoke up, crime'd run wild, but so could revenge.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "justice", "family"]
  },
  {
    "id": "34",
    "scenario": "You're a fisherman who can overfish to feed your village, but it might collapse the stock. Do you do it?",
    "options": [
      {
        "id": "1",
        "text": "I'd overfish—feeding my people now outweighs a maybe-problem later.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd hold back—rules about limits are there for a reason, and I won't break them.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd ask myself who I am—do I take for today, or save for tomorrow? That's me.",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about the village—if we all overfished, we'd all starve eventually.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "environment", "community"]
  },
  {
    "id": "35",
    "scenario": "You're a voter, and a candidate you like admits to a scandal. Do you still vote for them?",
    "options": [
      {
        "id": "1",
        "text": "I'd vote for them—if they'll do the most good, their mess doesn't change that.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd switch—honesty's a rule I won't toss out, even for a good platform.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd go with my gut—can I back someone flawed, or do I need cleaner hands?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about trust—if they lie now, what's that mean for all of us later?",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "politics", "trust"]
  },
  {
    "id": "36",
    "scenario": "You're a counselor who learns a client plans to hurt someone. Do you break confidentiality?",
    "options": [
      {
        "id": "1",
        "text": "I'd tell—stopping harm outweighs their trust in me, even if it's ugly.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd keep quiet—confidentiality's a rule I can't break, no matter what they say.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd decide based on me—am I okay risking lives, or do I act no matter the cost?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about trust—if clients can't rely on me, who'll ever open up again?",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "confidentiality", "duty"]
  },
  {
    "id": "37",
    "scenario": "You're a hiker who finds an injured stranger but helping them means missing a rescue chopper. What do you do?",
    "options": [
      {
        "id": "1",
        "text": "I'd stay—saving them beats my own escape, even if it's a gamble for me.",
        "category": EthicalCategory.OUTCOME,
        "explanation": "This option focuses on achieving the best overall result."
      },
      {
        "id": "2",
        "text": "I'd go—my survival's a rule I can't ditch, no matter who's hurt.",
        "category": EthicalCategory.RULE,
        "explanation": "This choice is based on the idea that some rules should never be broken."
      },
      {
        "id": "3",
        "text": "I'd ask myself who I am—do I leave them, or stick around because it's right?",
        "category": EthicalCategory.CHARACTER,
        "explanation": "This option reflects your personal values and integrity."
      },
      {
        "id": "4",
        "text": "I'd think about us all—if no one helped strangers, we'd all be lost out here.",
        "category": EthicalCategory.SOCIETY,
        "explanation": "This choice weighs the broader social impact and fairness."
      }
    ],
    "tags": ["ethics", "survival", "compassion"]
  }
];
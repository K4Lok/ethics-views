// Philosophical Theories
export const theories = [
    {
      "id": "1",
      "name": "Kantian Ethics",
      "description": "An ethical system based on the categorical imperative, emphasizing duty and intention over outcomes.",
      "keyFigures": ["Immanuel Kant"],
      "keywords": ["categorical imperative", "duty", "moral law"]
    },
    {
      "id": "2",
      "name": "Utilitarianism",
      "description": "An ethical theory that judges actions by their consequences, specifically aiming to maximize overall happiness and minimize suffering.",
      "keyFigures": ["Jeremy Bentham", "John Stuart Mill"],
      "keywords": ["happiness", "consequences", "greatest good for the greatest number"]
    },
    {
      "id": "3",
      "name": "Virtue Ethics",
      "description": "A theory that emphasizes the role of character and virtue in moral philosophy rather than either doing one’s duty or acting to bring about good consequences.",
      "keyFigures": ["Aristotle"],
      "keywords": ["virtue", "character", "eudaimonia"]
    },
    {
      "id": "4",
      "name": "Deontological Ethics",
      "description": "An approach to ethics that emphasizes duties and rules. While Kantian ethics is a prominent form, other deontological views also focus on the intrinsic rightness of actions.",
      "keyFigures": ["W. D. Ross"],
      "keywords": ["duty", "rights", "moral rules"]
    },
    {
      "id": "5",
      "name": "Contractualism",
      "description": "An ethical theory which holds that moral norms derive their normative force from the idea of contract or mutual agreement.",
      "keyFigures": ["Thomas Scanlon"],
      "keywords": ["mutual agreement", "contract", "justifiability"]
    },
    {
      "id": "6",
      "name": "Care Ethics",
      "description": "A feminist philosophical perspective that emphasizes interpersonal relationships and the importance of care and compassion in ethical decision-making.",
      "keyFigures": ["Carol Gilligan"],
      "keywords": ["care", "relationships", "empathy"]
    },
    {
      "id": "7",
      "name": "Existentialist Ethics",
      "description": "A branch of philosophy that focuses on individual freedom, choice, and responsibility, emphasizing authenticity and personal accountability.",
      "keyFigures": ["Jean-Paul Sartre", "Simone de Beauvoir"],
      "keywords": ["freedom", "authenticity", "responsibility"]
    },
    {
      "id": "8",
      "name": "Pragmatic Ethics",
      "description": "An ethical approach that evaluates moral decisions based on practical outcomes and the context of the situation, often associated with American pragmatism.",
      "keyFigures": ["William James", "John Dewey"],
      "keywords": ["practicality", "context", "outcome"]
    },
    {
      "id": "9",
      "name": "Nietzschean Ethics",
      "description": "A controversial perspective that critiques traditional moral values and advocates for the re-evaluation of morals, focusing on life-affirmation and the will to power.",
      "keyFigures": ["Friedrich Nietzsche"],
      "keywords": ["revaluation", "will to power", "master-slave morality"]
    },
    {
      "id": "10",
      "name": "Confucian Ethics",
      "description": "An ethical framework rooted in the teachings of Confucius that emphasizes virtues such as benevolence, righteousness, propriety, and wisdom in maintaining social harmony.",
      "keyFigures": ["Confucius"],
      "keywords": ["benevolence", "propriety", "social harmony"]
    }
  ];

// Moral Dilemmas
export const dilemmas = [
    {
      "id": "1",
      "scenario": "A runaway trolley is heading towards five people tied to the track. You can pull a lever to divert it to another track, where it will hit one person.",
      "options": [
        {
          "id": "1",
          "text": "Pull the lever to save five at the cost of one life.",
          "philosophy": ["Utilitarianism"],
          "explanation": "This choice prioritizes the greater good by minimizing overall harm."
        },
        {
          "id": "2",
          "text": "Do not pull the lever, respecting the inviolability of individual rights.",
          "philosophy": ["Deontology"],
          "explanation": "This option upholds a duty to respect individual rights regardless of the outcome."
        },
        {
          "id": "3",
          "text": "Assess the situation from a virtue ethics standpoint, considering what a compassionate and prudent person would do.",
          "philosophy": ["Virtue Ethics"],
          "explanation": "A virtuous individual might seek a balanced approach that reflects both compassion and wisdom in decision-making."
        },
        {
          "id": "4",
          "text": "Decide based on a contractarian perspective, imagining what fair and rational agents would agree upon.",
          "philosophy": ["Contractualism"],
          "explanation": "This choice is grounded in fairness and mutual agreement, emphasizing the rights and welfare of all involved."
        }
      ],
      "tags": ["ethics", "trolley problem", "moral philosophy"]
    },
    {
      "id": "2",
      "scenario": "Heinz's wife is critically ill, and a drug that could save her is unaffordable. Should Heinz steal the drug?",
      "options": [
        {
          "id": "1",
          "text": "Steal the drug to save a life.",
          "philosophy": ["Utilitarianism"],
          "explanation": "The action is justified by the significant benefit of preserving life."
        },
        {
          "id": "2",
          "text": "Refrain from stealing because theft violates established moral and legal norms.",
          "philosophy": ["Deontology"],
          "explanation": "This option upholds the principle that breaking rules is inherently wrong regardless of the outcome."
        },
        {
          "id": "3",
          "text": "Act from a virtue ethics perspective by emphasizing compassion and generosity towards loved ones.",
          "philosophy": ["Virtue Ethics"],
          "explanation": "A virtuous approach would focus on the moral character of the individual, balancing empathy with practical wisdom."
        },
        {
          "id": "4",
          "text": "Consider care ethics by focusing on the responsibilities and deep relational ties involved.",
          "philosophy": ["Care Ethics"],
          "explanation": "This option values the emotional bonds and care obligations that may justify taking extraordinary measures."
        }
      ],
      "tags": ["ethics", "Heinz dilemma", "moral decision-making"]
    },
    {
      "id": "3",
      "scenario": "A lifeboat has limited space during a shipwreck. Who should be given priority to save lives?",
      "options": [
        {
          "id": "1",
          "text": "Prioritize those with the highest chance of survival or potential to contribute to society.",
          "philosophy": ["Utilitarianism"],
          "explanation": "This approach seeks to maximize overall survival and future benefits."
        },
        {
          "id": "2",
          "text": "Distribute space equally among all, respecting the inherent worth of every individual.",
          "philosophy": ["Deontology"],
          "explanation": "Every life is of equal moral worth and should be treated without bias."
        },
        {
          "id": "3",
          "text": "Adopt a virtue ethics approach by considering qualities like courage and prudence when making a choice.",
          "philosophy": ["Virtue Ethics"],
          "explanation": "A decision informed by virtue ethics weighs both practical outcomes and character-based considerations."
        },
        {
          "id": "4",
          "text": "Apply principles from Rawlsian justice by imagining decisions made behind a veil of ignorance.",
          "philosophy": ["Rawlsian Justice"],
          "explanation": "This perspective emphasizes fairness and impartiality, ensuring decisions do not favor any particular group."
        }
      ],
      "tags": ["ethics", "lifeboat dilemma", "resource allocation"]
    },
    {
      "id": "4",
      "scenario": "You witness a close friend lying to protect another friend from harm. Should you expose the lie?",
      "options": [
        {
          "id": "1",
          "text": "Expose the lie to uphold the duty of honesty and accountability.",
          "philosophy": ["Deontology"],
          "explanation": "Honesty is seen as a fundamental duty that should be maintained regardless of personal relationships."
        },
        {
          "id": "2",
          "text": "Keep the secret to preserve trust and protect your friend.",
          "philosophy": ["Care Ethics"],
          "explanation": "Prioritizing care for close relationships might justify concealing the truth to avoid harm."
        },
        {
          "id": "3",
          "text": "Expose the lie if doing so minimizes broader harm in the long term.",
          "philosophy": ["Utilitarianism"],
          "explanation": "A utilitarian view supports revealing the truth if it results in the greatest overall benefit."
        },
        {
          "id": "4",
          "text": "Reflect from a virtue ethics perspective by balancing honesty with loyalty.",
          "philosophy": ["Virtue Ethics"],
          "explanation": "This option considers the importance of cultivating both honesty and compassion, aiming for a balanced resolution."
        }
      ],
      "tags": ["ethics", "honesty", "moral conflict"]
    },
    {
      "id": "5",
      "scenario": "A whistleblower uncovers corporate malpractice that could harm the public. Should they reveal the information despite potential personal loss?",
      "options": [
        {
          "id": "1",
          "text": "Reveal the information to protect the public interest.",
          "philosophy": ["Utilitarianism"],
          "explanation": "The potential benefit to society by preventing harm justifies the whistleblower’s actions."
        },
        {
          "id": "2",
          "text": "Remain silent to avoid personal and professional risks.",
          "philosophy": ["Ethical Egoism"],
          "explanation": "This approach prioritizes the individual’s own welfare above the collective benefit."
        },
        {
          "id": "3",
          "text": "Disclose the malpractice based on a duty to truth and accountability.",
          "philosophy": ["Deontology"],
          "explanation": "A deontological stance emphasizes that one has a moral duty to uphold truth, regardless of personal consequences."
        },
        {
          "id": "4",
          "text": "Consider the relational impact using care ethics, weighing the obligation to both colleagues and the public.",
          "philosophy": ["Care Ethics"],
          "explanation": "This perspective focuses on nurturing trust and responsibility within the community."
        }
      ],
      "tags": ["ethics", "whistleblowing", "corporate ethics"]
    },
    {
      "id": "6",
      "scenario": "During a pandemic, a hospital must decide how to allocate a limited number of ventilators. Should they favor those with the best survival odds?",
      "options": [
        {
          "id": "1",
          "text": "Allocate ventilators to patients most likely to survive.",
          "philosophy": ["Utilitarianism"],
          "explanation": "This option maximizes lives saved by prioritizing those with higher survival chances."
        },
        {
          "id": "2",
          "text": "Distribute ventilators on a first-come, first-served basis to ensure equal treatment.",
          "philosophy": ["Deontology"],
          "explanation": "Every patient is treated equally, upholding the principle of fairness regardless of prognosis."
        },
        {
          "id": "3",
          "text": "Randomly assign ventilators to avoid any biases.",
          "philosophy": ["Egalitarianism"],
          "explanation": "An egalitarian approach treats all individuals equally, eliminating preferential treatment."
        },
        {
          "id": "4",
          "text": "Evaluate individual needs compassionately while considering broader outcomes.",
          "philosophy": ["Virtue Ethics"],
          "explanation": "A virtuous decision blends empathy with practical considerations to balance care and efficiency."
        }
      ],
      "tags": ["ethics", "medical ethics", "resource allocation"]
    },
    {
      "id": "7",
      "scenario": "In a combat scenario, a commander must decide whether to sacrifice a small unit to save a larger force.",
      "options": [
        {
          "id": "1",
          "text": "Sacrifice the small unit if it means saving many more lives.",
          "philosophy": ["Utilitarianism"],
          "explanation": "Reducing overall casualties is seen as the morally preferable option."
        },
        {
          "id": "2",
          "text": "Protect the small unit, as every life is intrinsically valuable.",
          "philosophy": ["Deontology"],
          "explanation": "This view holds that each individual has inherent worth that must not be compromised."
        },
        {
          "id": "3",
          "text": "Consider the honorable aspects of sacrifice and courage.",
          "philosophy": ["Virtue Ethics"],
          "explanation": "A virtue ethics approach would weigh the moral character and honor in both sacrificing and protecting lives."
        },
        {
          "id": "4",
          "text": "Evaluate the decision using just war principles, weighing proportionality and necessity.",
          "philosophy": ["Just War Theory"],
          "explanation": "This option assesses whether the sacrifice is morally justified within the ethical framework of warfare."
        }
      ],
      "tags": ["ethics", "military", "sacrifice dilemma"]
    },
    {
      "id": "8",
      "scenario": "An autonomous vehicle must choose between swerving to avoid hitting a group of pedestrians and endangering its passengers.",
      "options": [
        {
          "id": "1",
          "text": "Program the vehicle to minimize total harm, even if it risks passengers.",
          "philosophy": ["Utilitarianism"],
          "explanation": "This choice is based on reducing overall harm in a critical situation."
        },
        {
          "id": "2",
          "text": "Ensure the safety of the passengers, prioritizing those inside the vehicle.",
          "philosophy": ["Deontology"],
          "explanation": "A duty to protect passengers may take precedence over a calculus of overall harm."
        },
        {
          "id": "3",
          "text": "Adopt a balanced approach by considering compassion and prudence for all parties involved.",
          "philosophy": ["Virtue Ethics"],
          "explanation": "A virtue ethics perspective would seek a solution that honors both empathy and practical responsibility."
        },
        {
          "id": "4",
          "text": "Protect the rights of pedestrians as much as those of the passengers.",
          "philosophy": ["Rights-Based Approach"],
          "explanation": "This option emphasizes safeguarding the fundamental rights of everyone involved."
        }
      ],
      "tags": ["ethics", "autonomous vehicles", "modern dilemmas"]
    },
    {
      "id": "9",
      "scenario": "A government must decide whether to impose strict environmental regulations that may slow economic growth but protect the planet.",
      "options": [
        {
          "id": "1",
          "text": "Enact strict regulations to safeguard the environment for future generations.",
          "philosophy": ["Utilitarianism"],
          "explanation": "Long-term benefits to society and the planet justify short-term economic sacrifices."
        },
        {
          "id": "2",
          "text": "Prioritize economic growth to ensure immediate societal well-being.",
          "philosophy": ["Ethical Egoism"],
          "explanation": "Focusing on current economic stability can be seen as protecting the immediate interests of the nation."
        },
        {
          "id": "3",
          "text": "Adhere to duty-based environmental stewardship.",
          "philosophy": ["Deontology"],
          "explanation": "A deontological perspective argues that it is the government’s duty to protect the environment regardless of economic costs."
        },
        {
          "id": "4",
          "text": "Promote policies that reflect moderation and foresight in environmental management.",
          "philosophy": ["Virtue Ethics"],
          "explanation": "A virtuous approach balances the need for economic growth with the long-term health of the planet."
        }
      ],
      "tags": ["ethics", "environment", "policy dilemma"]
    },
    {
      "id": "10",
      "scenario": "Two suspects are interrogated in a high-stakes crime investigation. The police have evidence for one but not the other. Should one be pressured to confess?",
      "options": [
        {
          "id": "1",
          "text": "Pressure the suspect with evidence to expedite justice.",
          "philosophy": ["Utilitarianism"],
          "explanation": "This may lead to a quicker resolution and greater public safety overall."
        },
        {
          "id": "2",
          "text": "Avoid coercion to respect the rights and dignity of the suspect.",
          "philosophy": ["Deontology"],
          "explanation": "Upholding individual rights and due process is a moral imperative regardless of the case's urgency."
        },
        {
          "id": "3",
          "text": "Uphold a human rights perspective that emphasizes fair treatment and dignity.",
          "philosophy": ["Human Rights"],
          "explanation": "Respecting human dignity and legal rights is essential for just and ethical treatment."
        },
        {
          "id": "4",
          "text": "Seek a balanced, empathetic approach that considers both justice and compassion.",
          "philosophy": ["Virtue Ethics"],
          "explanation": "A virtuous approach weighs the need for justice with an understanding of the human condition."
        }
      ],
      "tags": ["ethics", "justice", "interrogation dilemma"]
    }
  ];

// Vocabulary Terms
export const vocabulary = [
    {
      "term": "Utilitarianism",
      "definition": "An ethical theory that promotes actions that maximize overall happiness and well-being.",
      "relatedTerms": ["consequentialism", "the greater good"]
    },
    {
      "term": "Deontology",
      "definition": "An ethical framework that judges the morality of an action based on rules or duties, independent of the consequences.",
      "relatedTerms": ["duty", "moral law"]
    },
    {
      "term": "Virtue Ethics",
      "definition": "A moral philosophy that emphasizes character, virtue, and the development of good habits as the basis of ethical behavior.",
      "relatedTerms": ["character", "excellence", "eudaimonia"]
    },
    {
      "term": "Consequentialism",
      "definition": "A theory that states that the morality of an action is contingent upon its outcomes or results.",
      "relatedTerms": ["utilitarianism", "outcomes"]
    },
    {
      "term": "Categorical Imperative",
      "definition": "A central concept in Kantian ethics, which dictates that one should act only according to maxims that can be universally applied.",
      "relatedTerms": ["universal law", "duty"]
    },
    {
      "term": "Moral Relativism",
      "definition": "The view that moral judgments are true or false only relative to a particular standpoint, such as a cultural or historical context.",
      "relatedTerms": ["cultural relativism", "subjectivism"]
    },
    {
      "term": "Ethical Egoism",
      "definition": "A normative ethical theory that holds that actions are morally right if they maximize good for oneself.",
      "relatedTerms": ["self-interest", "individualism"]
    },
    {
      "term": "Contractarianism",
      "definition": "A theory that views moral norms and political arrangements as based on an implicit social contract among individuals.",
      "relatedTerms": ["social contract", "mutual agreement"]
    },
    {
      "term": "Natural Law",
      "definition": "An ethical theory which posits that morality is grounded in universal human nature and inherent principles of justice.",
      "relatedTerms": ["inherent rights", "objective morality"]
    },
    {
      "term": "Care Ethics",
      "definition": "A perspective that emphasizes the importance of interpersonal relationships and care as a fundamental ethical value.",
      "relatedTerms": ["empathy", "relationship", "responsiveness"]
    }
  ];
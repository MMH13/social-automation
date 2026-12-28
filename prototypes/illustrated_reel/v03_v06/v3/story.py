"""Video 3 (female): why you replay conversations at 3am."""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from lib import parse
A=(.6,.36,.75);B=(.72,.32,.75);C=(.82,.3,.8);D=(.5,.44,.7)  # calm, warm, emotional, explaining
L,S=parse([
("It's three in the morning.| You're almost asleep.| And your brain| presses... play.",*A),
("That one thing you said.| And suddenly,| you're wide awake.",*B),
("There's one question| that can switch it off.| Stay with me.",*A),
("This is Nora.| Tonight, she went out for dinner.| And the waiter said,| enjoy your meal.",*A),
("And Nora said...| you too.",*B),
("That's it.| That's the whole crime.",*A),
("But at three in the morning,| her brain makes it a movie.| In slow motion.| With the lights on her.",*B),
("In this version,| the whole restaurant heard it.| Everyone stopped eating.| Everyone laughed.",*B),
("So she plays it again.| And again.| And every time, it gets worse.",*C),
("Then her brain says,| while you're up...| remember that meeting?| Remember school?",*B),
("Here's why it happens at night.| All day, you're too busy to hear it.| At night, it finally| has your attention.",*A),
("And your brain isn't being cruel.| It's trying to protect you.| It thinks, if we study this,| we'll never be embarrassed again.",*A),
("Psychologists call it| the spotlight effect.| We think everyone is watching us,| far more than they really are.",*D),
("But here's the part| Nora never sees.| Across town,| the waiter is awake too.",*B),
("And he's not thinking about her.| He's thinking about the soup| he spilled on table four.",*A),
("Everyone is lying in the dark,| starring in their own movie.| Nobody is watching yours.",*B),
("So next time it presses play,| ask yourself this.",*A),
("Do I remember theirs?",*B),
("The awkward things| other people said last week.| You can't name one.",*A),
("So Nora closes her eyes.| And for once...| the screen goes dark.",*B),
("What does your brain replay?| Tell me in the comments.| You're not the only one.",*A)])
BEATS={(1,12):.4,(5,3):.5,(10,7):.35,(15,6):.2,(20,8):.5}
GAP={3:.35,5:.6,6:.5,9:.4,13:.3,14:.6,15:.5,16:.6,17:.4,18:1.1,19:.5,20:1.0}

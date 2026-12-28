"""Video 6 (male): why you miss someone who hurt you."""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from lib import parse
A=(.6,.36,.75);B=(.72,.32,.75);C=(.82,.3,.8);D=(.5,.44,.7)  # calm, warm, emotional, explaining
L,S=parse([
("You know they hurt you.| So why...| do you still miss them?",*C),
("It's not because you're weak.| And it might not even be them| that you miss.| Wait for it.",*A),
("This is Clara.| And this was Max.| In the beginning, it was flowers.| Every single day.",*A),
("Then one day, nothing.| No call. No reason.| Just silence.",*B),
("She cried. She blamed herself.| And then he came back,| with the biggest flowers of all.",*B),
("Cold for a week.| Warm for a night.| Cold again.| Warm again.",*A),
("And that's the trap.| Think of a slot machine.| If it never paid,| you'd walk away.",*A),
("But if it pays sometimes?| You can't stop pulling.",*B),
("Psychologists call it| intermittent reinforcement.| And it's one of the hardest patterns| to walk away from.",*D),
("So when Clara finally left,| her body didn't know it was over.| Her hand still reached| for the phone.",*B),
("And her memory played tricks.| It kept the beach.| It kept the dancing.| It cut out the crying.",*B),
("Then, one rainy night,| the phone lights up.| It's Max.| I miss you.",*B),
("Her heart jumps.| Her thumb is right there.| One word,| and it all starts again.",*C),
("But Clara had written a letter.| On the worst night.| To herself.",*B),
("It said, you're going to miss him.| When you do,| remember tonight.| Remember how small you felt.",*C),
("And that's when| she finally sees it.",*A),
("You don't miss them.| You miss who you hoped| they would be.",*C),
("Missing someone| is not a sign to go back.| It only means| your love was real.",*B),
("So she puts the phone down.| She cries.| And she stays gone.",*C),
("And one morning, months later,| she realizes...| she didn't think of him at all.",*B),
("If someone you know| is one text away from going back,| send them this.",*A)])
BEATS={(1,7):.5,(4,4):.5,(8,5):.45,(12,8):.3,(17,4):.5,(19,8):.5,(20,7):.45}
GAP={2:.4,4:.5,5:.4,8:.5,12:.6,13:.5,15:.8,16:.5,17:1.1,18:.6,19:.9,20:.9}

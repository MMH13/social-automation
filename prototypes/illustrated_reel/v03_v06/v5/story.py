"""Video 5 (female): peacekeeper or people pleaser?"""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from lib import parse
A=(.6,.36,.75);B=(.72,.32,.75);C=(.82,.3,.8);D=(.5,.44,.7)  # calm, warm, emotional, explaining
L,S=parse([
("You said yes.| But your whole body...| said no.",*B),
("So are you a peacekeeper?| Or a people pleaser?| From the outside,| they look the same.",*A),
("But one question| tells them apart.| I'll give it to you at the end.",*A),
("This is Rosa.| Everyone loves Rosa.| Because Rosa| always says yes.",*A),
("Can you drive me to the airport,| at five in the morning?| Yes!",*B),
("Can you work this weekend?| Yes.| Can you lend me some money?| Yes.",*A),
("The waiter brings| the wrong food.| She says, it's perfect.",*A),
("And every time she says yes,| a little piece of her...| disappears.",*C),
("She says sorry| when someone bumps into her.| She laughs| at jokes that hurt.",*B),
("Then one night, a friend asks| something simple.| What do you want to eat?",*A),
("And Rosa opens her mouth.| And she has no idea.",*C),
("She knows what everyone else likes.| She forgot to keep a list| for herself.",*C),
("Some therapists call it| the fawn response.| When you were small,| keeping people happy| kept you safe.",*D),
("A peacekeeper makes peace| with everyone.| A people pleaser makes peace| with everyone...| except herself.",*B),
("So before your next yes,| stop. And ask.",*A),
("Am I being kind,| or am I scared?",*C),
("The next day, the phone rings.| Can you do me a favor?| And her heart starts racing.",*B),
("She takes a breath.| Not this time.",*B),
("And then...| nothing breaks.| Her friend just says,| okay, no problem.",*A),
("Some people will only| love your yes.| The right ones will stay| for your no.",*C),
("So, which one are you?| The peacekeeper,| or the people pleaser?",*A)])
BEATS={(1,7):.5,(8,11):.4,(11,5):.6,(14,13):.5,(16,4):.4,(18,4):.6,(19,2):.5}
GAP={3:.4,8:.6,10:.5,11:.8,12:.6,14:.7,15:.4,16:1.1,18:.8,19:.5,20:.8}

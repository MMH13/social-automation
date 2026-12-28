"""Video 4 (male): why you can't rest without feeling guilty."""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from lib import parse
A=(.6,.36,.75);B=(.72,.32,.75);C=(.82,.3,.8);D=(.5,.44,.7)  # calm, warm, emotional, explaining
L,S=parse([
("You finally sit down.| And ten seconds later...| you feel guilty.",*B),
("There's a voice in your head.| And it says,| shouldn't you be doing something?",*A),
("That voice isn't yours.| Wait until you see| where it came from.",*B),
("This is Leo.| It's Sunday. The house is quiet.| He sits on the couch.",*A),
("And the voice says,| the dishes.| So he gets up.",*A),
("He sits again.| The emails. He gets up.| He sits again.| The garage.",*B),
("By midnight,| he's done everything.| Except rest.",*B),
("He charges his phone| at twenty percent.| But himself?| He runs down to one.",*B),
("And people love it.| They say, I don't know how you do it.| And Leo smiles,| because that feels like love.",*A),
("Then one day,| his little girl draws the family.| Mom. Herself.| The dog.",*A),
("He asks, where's Daddy?| And she points...| to a closed door.",*C),
("Daddy's working.",*B),
("That night, he finally sits still.| And the voice comes back.| But this time,| he listens to who it sounds like.",*B),
("He's nine years old.| He brings home a perfect score.| And for the first time all week,| his father looks up.",*C),
("That's the day he learned it.| When I do well, I'm loved.| When I stop,| I disappear.",*C),
("Psychologists call it| contingent self worth.| Your value goes up and down| with what you get done.",*D),
("But nobody asks a baby| what it finished today.| You were worth loving| before you did anything at all.",*C),
("So when the voice starts,| tell it this.| Rest is not a reward.",*B),
("The next Sunday, the dishes wait.| Leo lies on the floor,| with a crayon in his hand.",*A),
("And she draws a new picture.| This time...| he's in it.",*C),
("What does your voice say| when you rest?| Tell me in the comments.",*A)])
BEATS={(1,8):.45,(7,5):.5,(8,9):.45,(11,7):.5,(15,15):.45,(18,8):.5,(20,8):.5}
GAP={3:.4,7:.6,8:.5,11:.5,12:1.0,13:.4,14:.6,15:.8,17:.7,18:.9,20:1.2}

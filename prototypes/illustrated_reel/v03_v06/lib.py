"""'|' separates caption cards. Each line: (text, exaggeration, cfg, temperature)."""
def parse(lines):
    L=[(t.replace('|',''),*o) for t,*o in lines];L=[(' '.join(t.split()),*o) for t,*o in L]
    S=[[c.strip() for c in t.split('|')] for t,*_ in lines];return L,S

MOV X0, #3
CMP X0, #3
B.EQ equal
MOV X0, #9
RET
equal:
MOV X0, #42
RET
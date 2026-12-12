# Removes the room behind the person. Coordinates below are for the current photo.
import cv2, numpy as np
im=cv2.imread('assets/original.jpeg'); h,w=im.shape[:2]
P=lambda p:np.array(p,np.int32)
m=np.full((h,w),cv2.GC_PR_BGD,np.uint8)
cv2.fillPoly(m,[P([(285,940),(290,420),(350,180),(470,0),(720,0),(960,110),(1190,400),(1204,940),(130,940),(150,840),(330,740),(340,690),(195,640),(190,560),(260,470),(330,460)])],cv2.GC_PR_FGD)
cv2.fillPoly(m,[P([(420,120),(660,120),(740,300),(720,450),(560,560),(720,640),(720,900),(520,900),(420,660),(220,640),(215,540),(300,470),(390,480),(360,300)]),P([(720,200),(900,300),(1000,600),(1050,900),(800,900),(760,500)])],cv2.GC_FGD)
for q in [[(0,0),(360,0),(290,250),(240,420),(170,530),(150,700),(210,760),(0,940)],[(1010,0),(1204,0),(1204,260),(1140,200)]]: cv2.fillPoly(m,[P(q)],cv2.GC_BGD)
cv2.grabCut(im,m,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK)
a=np.where((m==1)|(m==3),255,0).astype(np.uint8)
a=cv2.GaussianBlur(cv2.morphologyEx(a,cv2.MORPH_OPEN,np.ones((5,5))),(5,5),0)
c,_=cv2.findContours(a,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
f=np.zeros_like(a); cv2.drawContours(f,c,-1,255,-1); a=cv2.GaussianBlur(f,(5,5),0)
out=np.dstack([im,a])[:,170:1130]
cv2.imwrite('assets/portrait.webp',cv2.resize(out,(720,705),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,90])

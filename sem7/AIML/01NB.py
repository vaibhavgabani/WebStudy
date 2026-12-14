import pandas as pd
df = pd.read_csv("titanic.csv");
df.head()
df.isna().sum()

from numpy import median
from sklearn.preprocessing import LabelEncoder
df["Age"] = df["Age"].fillna(df["Age"].median())
df["Embarked"] = df["Embarked"].fillna(df["Embarked"].mode()[0])

df["Sex"] = LabelEncoder().fit_transform(df["Sex"])
df["Embarked"] = LabelEncoder().fit_transform(df["Embarked"])
df.isna().sum()
df.head()

x = df[["Survived","Pclass","Sex","Age","SibSp"]]
y = df["Embarked"]

from sklearn.model_selection import train_test_split

x_train,x_test,y_train,y_test = train_test_split(x,y,test_size=0.2,random_state=42)

from sklearn.naive_bayes import GaussianNB

model = GaussianNB()

model.fit(x_train,y_train)

from sklearn.metrics import accuracy_score,precision_score,f1_score

pre = model.predict(x_test)

acc = accuracy_score(y_test,pre)*100
acc
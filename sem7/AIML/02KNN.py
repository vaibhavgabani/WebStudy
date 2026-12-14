import pandas as pd

df = pd.read_csv("titanic.csv")
df.head()
df.isna().sum()

from numpy import median

df["Age"] = df["Age"].fillna(df["Age"].median())
df["Embarked"] = df["Embarked"].fillna(df["Embarked"].mode()[0])

from sklearn.preprocessing import LabelEncoder
df["Sex"] = LabelEncoder().fit_transform(df["Sex"])
df["Embarked"] = LabelEncoder().fit_transform(df["Embarked"])

x = df[["Survived","Pclass","Sex","Age","SibSp","Parch"]]
y = df["Embarked"]

from sklearn.model_selection import train_test_split
x_train,x_test,y_train,y_test = train_test_split(x,y,train_size=0.2,random_state=42)

from sklearn.neighbors import KNeighborsClassifier

model = KNeighborsClassifier(n_neighbors=4,metric="manharttan")

model.fit(x_train,y_train)

from sklearn.metrics import accuracy_score,precision_score,f1_score

pre = model.predict(x_test)

acc = accuracy_score(y_test,pre)*100
acc
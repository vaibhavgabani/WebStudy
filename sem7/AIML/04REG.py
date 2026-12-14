import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error,mean_absolute_error,r2_score

df = pd.read_csv("Salary_Data.csv")
df.isna().sum()
print(df.shape)


X = df[["YearsExperience"]]
y = df["Salary"]

print(df.shape)
print(X.shape)
print(y.shape)

X_train,X_test,y_train,y_test = train_test_split(
    X,y,test_size=0.2,random_state=10
)

model = LinearRegression()


model.fit(X_train,y_train)

y_pred=model.predict(X_test)

import matplotlib.pyplot as plt

plt.title("Regression Line")
plt.scatter(X,y)
plt.plot(X,model.predict(X))
plt.show()
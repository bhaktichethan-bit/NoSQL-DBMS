# Export employee records to CSV
mongoexport --db=Employee --collection=employees --type=csv --fields=EmpId,Name,Age,Dept,Salary,Email-Id --out=employees.csv

# Import the exported CSV
mongoimport --db=Employee --collection=employees --type=csv --headerline --file=employees.csv

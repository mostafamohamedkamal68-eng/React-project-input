React-project-input
Contact Manager and API Practice Project (to do list)

Project Overview :

This is a contact management project built with React and TypeScript

You can add a contact name and phone number search for contacts edit their details or delete them

The project also includes two practice sections for working with online data One displays a sample post and the other displays sample user names

How the App  starts :

1- index html provides the area where the app appears

2- main tsx starts React sets up React Query and loads the styles

3- App.tsx is the main screen It manages contacts and displays the online data sections

To run the project open the React typescript folder run npm install and then run npm run dev

Project Parts :

App.tsx contains the main form for adding searching editing and deleting contacts

contactstore tsx contains the contact data and the functions for adding editing and deleting contacts

types ts defines the structure of a contact including its number name and phone number

Product.tsx fetches a sample post from JSONPlaceholder using Axios and displays a loading message while the data is being retrieved

Query.tsx fetches user names from JSONPlaceholder using React Query and displays the loading state any errors or the returned data

Other files include Createcontactfrom tsx Contactlist tsx Searchform tsx Input tsx and Inputname tsx These files contain separate components but the current screen in App tsx performs the same functions directly and does not use them

Data and Features :

useState : stores temporary information such as the search text and the contact number being edited

Zustand : stores the contact list the next number to assign and the functions for adding editing and deleting contacts

persist : saves Zustand data in the browser so it remains after the page is refreshed

Immer : makes it easier to update contact data inside Zustand

useEffect : starts loading the sample post when the Product tsx component appears

useQuery : loads the users and tracks the loading and error states The results are cached temporarily for five minutes

Axios sends requests to retrieve the sample user and post data

Routes are not currently used The app has one screen and does not navigate between pages

Contacts and Data :

A sample contact is available when the project starts Each new contact is assigned a number automatically

Search checks the contact number name and phone number

Contact changes are saved in the same browser The project does not send them to a server or database

Interface and Project Limitations :

The styling uses Tailwind CSS which is loaded from index css

The user and post data comes from JSONPlaceholder and is for practice An internet connection is required to display it

Contact management is stored locally on the device This is a practice project and does not include user accounts or a real server

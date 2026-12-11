# Week 4: XML vs JSON comparison
 
Team members: Thar Htet Zaw (6712149) , Han Min Khant Oo (6712157)
 
Open `patients.xml` (Week 3 format) and `patients.json` (this week) side by side. Both files describe the same two fictional patients. Replace each `___` with your answer, then commit with the message `Complete XML vs JSON comparison`.
 
## 1. Identifiers and status
 
How does each format store a patient's `id` and `status`?
 
- XML: They are stored as attributes inside the opening tag, like `<patient id="P-101" status="critical">`. So they act more like metadata about the patient element.
- JSON: They are just normal key-value pairs inside the patient object, like `"id": "P-101"` and `"status": "critical"`. JSON doesn't have attributes, so everything is stored the same way.
 
## 2. Lists
 
How does each format store Amina Noor's list of allergies?
 
- XML: XML has no real array type, so the list is written as repeated child elements, one `<allergy>` element for each item inside an `<allergies>` element.
- JSON: It uses an actual array of strings: `"allergies": ["penicillin", "latex"]`. It's shorter and you can tell straight away that it's a list.
 
## 3. Size
 
Copy the numbers from the **XML vs JSON size** panel on your live site.
 
- patients.xml: 912 characters
- patients.json: 938 characters
- patients.json minified: 586 characters
 
Why is the indented JSON file larger than the minified version, and which one would a web API usually send?
 
The indented version has a lot of spaces and line breaks so it's easier for people to read, and all of those count as characters. Minifying removes them but the data stays exactly the same. A web API would usually send the minified version because it's smaller and faster to send. We were also surprised that our indented JSON was a bit bigger than the XML, but once it's minified it's much smaller (586 vs 912).
 
## 4. Special characters
 
In Week 3 you had to write `&amp;` for the ampersand in "Sepsis & dehydration". What does JSON need for the same text? Which characters must be escaped inside a JSON string?
 
Nothing special, we can just write `"Sepsis & dehydration"` with a normal `&`. In JSON the main characters that need escaping inside a string are the double quote (`\"`) and the backslash (`\\`), plus control characters like a new line (`\n`) or tab (`\t`).
 
## 5. Each student explains one nested value
 
Write the full path from the top of `patients.json` to one nested value, and the value it returns. Example: `clinic.patients[0].contact.phone` returns `"555-0142"`. Each student picks a different value.
 
| Student | Path | Value |
| --- | --- | --- |
| Thar Htet Zaw | `clinic.patients[0].contact.preferredLanguage` | `"Thai"` |
| Han Min Khant Oo | `clinic.patients[1].observations[0].value` | `118` |
 
## 6. Which format would you choose?
 
In one or two sentences: when would your team pick JSON, and when would you still pick XML?
 
We would pick JSON for most web apps and APIs because it's lighter, easier to read, and JavaScript can use it directly with `JSON.parse()`. We would still pick XML when a system already uses it or needs things JSON doesn't really have, like attributes, comments, or strict schema validation, for example some older healthcare systems.
has context menu
import json
from flask import Flask

app = Flask(__name__)
@app.route('/translate/<word1>')
def translate(word1):
    try:
        word1 = word1.lower()
        with open("flask-tehtavat/teht2/dictionary.json","r") as file:
            data = json.load(file)
            sana1 = data[word1]

        response = {
            "English" : word1,
            "Finnish" : sana1
        }
        return response
    except KeyError:
        response = {
            "error" : "Word not found"
        }
        return response

@app.route('/words')
def paste_dictionary():
    with open("flask-tehtavat/teht2/dictionary.json","r") as file:
        data = json.load(file)
        words = []

        for i in data.keys():
            words.append(i)

    return words
                

@app.errorhandler(404)
def page_not_found(error_code):
    response = f"message: {error_code}"

    return response


if __name__ == '__main__':
    app.run(use_reloader=True, host="127.0.0.1", port=3000)
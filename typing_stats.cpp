#include <algorithm>
#include <cstdlib>
#include <iostream>
#include <string>
using namespace std;

int main() {
    int choice;
    int difficulty;
    string original;
    string typed;
    int mistakes = 0;

    cout << "Typing Tutor - C++ Score Example\n";
    cout << "1. Beginner keys\n";
    cout << "2. Words practice\n";
    cout << "3. Sentence practice\n";
    cout << "4. Numbers practice\n";
    cout << "5. Punctuation practice\n";
    cout << "6. Story practice\n";
    cout << "Choose practice type: ";
    cin >> choice;
    cout << "Choose difficulty: 1 Easy, 2 Medium, 3 Hard: ";
    cin >> difficulty;
    cin.ignore();

    if (choice == 1) {
        original = difficulty == 1 ? "asdf jkl;" : "fall ask dad salad flask";
    } else if (choice == 2) {
        original = difficulty == 1 ? "apple river school pencil window" : "variable object method string number console";
    } else if (choice == 3) {
        original = difficulty == 1 ? "Every correct word is a small victory." : "Good typing starts with accuracy and grows into speed.";
    } else if (choice == 4) {
        original = "12 45 78 90 23 56";
    } else if (choice == 5) {
        original = "She said, \"Practice daily, but do not rush.\"";
    } else {
        original = "The message said, \"Error: missing semicolon.\" Kiran fixed it!";
    }

    cout << "Type this sentence:\n" << original << "\n\n";
    getline(cin, typed);

    int length = min(original.length(), typed.length());

    for (int i = 0; i < length; i++) {
        if (original[i] != typed[i]) {
            mistakes++;
        }
    }

    mistakes += abs((int)original.length() - (int)typed.length());

    int correct = original.length() - mistakes;
    if (correct < 0) {
        correct = 0;
    }

    double accuracy = (correct * 100.0) / original.length();
    char grade = accuracy >= 95 ? 'A' : accuracy >= 85 ? 'B' : 'C';

    cout << "\nResult Card\n";
    cout << "Mistakes: " << mistakes << endl;
    cout << "Accuracy: " << accuracy << "%" << endl;
    cout << "Grade: " << grade << endl;

    return 0;
}

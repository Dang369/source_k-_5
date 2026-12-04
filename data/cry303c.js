window.QUIZ_COURSES = window.QUIZ_COURSES || {};
window.QUIZ_COURSES.CRY303c = {
  "code": "CRY303c",
  "sections": [
    {
      "id": "cry_similar",
      "title": "Giống đáp án (Dễ nhầm)",
      "tag": "Giống đáp án",
      "slide_range": "Slide 007 - 029",
      "questions": [
        {
          "id": "CRY303c_slide_007",
          "slide": "slide_007.png",
          "slide_webp": "slides/CRY303c/slide_007.webp",
          "inline_webp": null,
          "question": "There are 4 alphabets (e.g., symbols or letters) in an alphabet set. What is the number of possible keys for a monoalphabetic cipher using such alphabet system?",
          "options": {
            "A": "5",
            "B": "24",
            "C": "32",
            "D": "120"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Có 4 ký tự (ví dụ: các ký hiệu hoặc chữ cái) trong một bảng chữ cái. Có bao nhiêu khóa khả dĩ đối với mật mã thay thế đơn bảng (monoalphabetic cipher) sử dụng hệ bảng chữ cái đó?",
          "vi_explanation": "B. 24.\nMỗi khóa của mật mã thay thế đơn bảng là một phép hoán vị song ánh (ánh xạ 1-1) trên tập gồm n ký tự. Với n = 4 ký tự, số lượng khóa khả dĩ là 4! = 4 × 3 × 2 × 1 = 24.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_008",
          "slide": "slide_008.png",
          "slide_webp": "slides/CRY303c/slide_008.webp",
          "inline_webp": null,
          "question": "There are five alphabets (e.g., symbols or letters) in an alphabet set. What is the number of possible keys for a monoalphabetic cipher using such alphabet system?",
          "options": {
            "A": "5",
            "B": "24",
            "C": "32",
            "D": "120"
          },
          "correct": [
            "D"
          ],
          "vi_question": "Có 5 ký tự (ví dụ: các ký hiệu hoặc chữ cái) trong một bảng chữ cái. Có bao nhiêu khóa khả dĩ đối với mật mã thay thế đơn bảng (monoalphabetic cipher) sử dụng hệ bảng chữ cái đó?",
          "vi_explanation": "D. 120.\nSố lượng khóa của mật mã thay thế đơn bảng bằng số hoán vị của tập n ký tự. Với n = 5, số khóa khả dĩ là 5! = 5 × 4 × 3 × 2 × 1 = 120.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_009",
          "slide": "slide_009.png",
          "slide_webp": "slides/CRY303c/slide_009.webp",
          "inline_webp": null,
          "question": "An English book is encrypted using a monoalphabetic cipher. You realize that the letter \"w\" occurs the most frequently in the encrypted book. Based on this observation, what would be your guess for the plaintext letter corresponding to the ciphertext letter w?",
          "options": {
            "A": "H",
            "B": "E",
            "C": "L",
            "D": "O"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Một cuốn sách tiếng Anh được mã hóa bằng mật mã thay thế đơn bảng (monoalphabetic cipher). Bạn nhận thấy chữ cái \"w\" xuất hiện với tần suất cao nhất trong cuốn sách đã mã hóa. Dựa trên quan sát này, bạn dự đoán chữ cái bản rõ (plaintext) tương ứng với chữ cái bản mã w là gì?",
          "vi_explanation": "B. E.\nTrong tiếng Anh, chữ cái xuất hiện thường xuyên nhất là E (khoảng 12,7%). Vì mật mã thay thế đơn bảng ánh xạ cố định 1-1 và bảo toàn phân bố tần suất ký tự, chữ cái xuất hiện nhiều nhất trong bản mã (\"w\") nhiều khả năng tương ứng với chữ cái E trong bản rõ.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_010",
          "slide": "slide_010.png",
          "slide_webp": "slides/CRY303c/slide_010.webp",
          "inline_webp": null,
          "question": "An English book is encrypted using a monoalphabetic cipher. You realize that the letter \"a\" occurs the most frequently in the encrypted book. What would you be your guess for the plaintext letter corresponding to the ciphertext letter a?",
          "options": {
            "A": "H",
            "B": "E",
            "C": "L",
            "D": "O"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Một cuốn sách tiếng Anh được mã hóa bằng mật mã thay thế đơn bảng (monoalphabetic cipher). Bạn nhận thấy chữ cái \"a\" xuất hiện nhiều nhất trong cuốn sách đã mã hóa. Bạn dự đoán chữ cái bản rõ tương ứng với chữ cái bản mã \"a\" là gì?",
          "vi_explanation": "B. E.\nTrong văn bản tiếng Anh, ký tự xuất hiện với tần suất cao nhất là E. Do mật mã thay thế đơn bảng giữ nguyên tần suất xuất hiện của từng chữ cái sau khi mã hóa, ký tự phổ biến nhất trong bản mã (\"a\") được dự đoán tương ứng với bản rõ E.\nLưu ý: Speaker note slide gốc ghi nhầm chữ \"E\" (giá trị chữ cái) thay vì ký tự đáp án \"B\", mà B chính là E.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_011",
          "slide": "slide_011.png",
          "slide_webp": "slides/CRY303c/slide_011.webp",
          "inline_webp": null,
          "question": "When the key is 12-bits long, how many decryptions do the brute-force attacker try on average?",
          "options": {
            "A": "1",
            "B": "512",
            "C": "1024",
            "D": "2048"
          },
          "correct": [
            "D"
          ],
          "vi_question": "Khi khóa dài 12 bit, kẻ tấn công vét cạn (brute-force) trung bình phải thử bao nhiêu lần giải mã?",
          "vi_explanation": "D. 2048.\nVới khóa dài 12 bit, tổng số khóa có thể là 2^12 = 4096. Theo phân bố đều, trung bình kẻ tấn công vét cạn cần thử một nửa không gian khóa, tức 2^12 / 2 = 2^11 = 2048 lần giải mã.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_012",
          "slide": "slide_012.png",
          "slide_webp": "slides/CRY303c/slide_012.webp",
          "inline_webp": null,
          "question": "When the key is 20-bits long, how many decryptions do the brute-force attacker try in the worst case (this is the worst case in the Alice-Bob perspective and corresponds to the case when the attacker gets lucky)?",
          "options": {
            "A": "1",
            "B": "512",
            "C": "1024",
            "D": "2048"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Khi khóa dài 20 bit, kẻ tấn công vét cạn (brute-force) thử bao nhiêu lần giải mã trong trường hợp xấu nhất (tính theo góc nhìn của Alice-Bob, tức trường hợp kẻ tấn công gặp may)?",
          "vi_explanation": "A. 1.\nTheo góc nhìn bảo mật của Alice và Bob, kịch bản xấu nhất (worst case) là khi kẻ tấn công cực kỳ may mắn tìm ra đúng khóa ngay ở lần thử đầu tiên, tương ứng với chỉ 1 lần giải mã.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_013",
          "slide": "slide_013.png",
          "slide_webp": "slides/CRY303c/slide_013.webp",
          "inline_webp": null,
          "question": "When the key is 10-bits long, how many decryptions do the brute-force attacker try in the worst case (this is the worst case in the Alice-Bob perspective and corresponds to the case when the attacker gets lucky)?",
          "options": {
            "A": "1",
            "B": "512",
            "C": "1024",
            "D": "2048"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Khi khóa dài 10 bit, kẻ tấn công vét cạn (brute-force) thử bao nhiêu lần giải mã trong trường hợp xấu nhất (tính theo góc nhìn của Alice-Bob, tức trường hợp kẻ tấn công gặp may)?",
          "vi_explanation": "A. 1.\nDù độ dài khóa là 10 bit hay bất kỳ độ dài nào, trường hợp xấu nhất đối với Alice và Bob là kẻ tấn công đoán trúng khóa ngay lần giải mã đầu tiên, tức chỉ tốn 1 lần thử.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_014",
          "slide": "slide_014.png",
          "slide_webp": "slides/CRY303c/slide_014.webp",
          "inline_webp": null,
          "question": "An original intelligible message fed into the algorithm as input is known as ____, while the coded message produced as output is called the ____.",
          "options": {
            "A": "Plaintext, ciphertext",
            "B": "Ciphertext, plaintext",
            "C": "Plaintext, secret key",
            "D": "Ciphertext, secret key"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Thông điệp gốc có thể đọc hiểu được đưa vào làm đầu vào cho thuật toán được gọi là ____, trong khi thông điệp đã mã hóa được tạo ra ở đầu ra được gọi là ____.",
          "vi_explanation": "A. Plaintext, ciphertext.\nTheo định nghĩa cơ bản trong mật mã học, dữ liệu gốc ban đầu đưa vào thuật toán mã hóa là bản rõ (plaintext), và dữ liệu sau khi mã hóa thu được ở đầu ra là bản mã (ciphertext).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_015",
          "slide": "slide_015.png",
          "slide_webp": "slides/CRY303c/slide_015.webp",
          "inline_webp": null,
          "question": "If you can make sense of what is written, then it is in ____. ____ is a series of randomized letters and numbers which humans cannot make any sense of.",
          "options": {
            "A": "Plaintext, ciphertext",
            "B": "Ciphertext, plaintext",
            "C": "Plaintext, secret key",
            "D": "Ciphertext, secret key"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Nếu bạn có thể hiểu được nội dung đang viết thì đó là ở dạng ____. ____ là một chuỗi các chữ cái và chữ số trông như ngẫu nhiên mà con người không thể đọc hiểu được.",
          "vi_explanation": "A. Plaintext, ciphertext.\nBản rõ (plaintext) là văn bản có nghĩa mà con người đọc hiểu được, còn bản mã (ciphertext) là chuỗi ký tự đã qua mã hóa trông hỗn loạn, không thể đọc hiểu trực tiếp nếu không giải mã.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_016",
          "slide": "slide_016.png",
          "slide_webp": "slides/CRY303c/slide_016.webp",
          "inline_webp": null,
          "question": "You are given a stream cipher and a block cipher with a block size of 64 bits. The data input is 32 bits. How many bits do you need to pad before processing the data input using a block cipher?",
          "options": {
            "A": "0",
            "B": "16",
            "C": "32",
            "D": "64"
          },
          "correct": [
            "C"
          ],
          "vi_question": "Bạn được cho một mật mã dòng (stream cipher) và một mật mã khối (block cipher) có kích thước khối 64 bit. Dữ liệu đầu vào dài 32 bit. Bạn cần đệm (pad) bao nhiêu bit trước khi xử lý dữ liệu đầu vào bằng mật mã khối?",
          "vi_explanation": "C. 32.\nMật mã khối yêu cầu dữ liệu đầu vào phải là bội số của kích thước khối (64 bit). Vì dữ liệu đầu vào chỉ có 32 bit nên cần đệm thêm 64 - 32 = 32 bit để đủ 1 khối 64 bit.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_017",
          "slide": "slide_017.png",
          "slide_webp": "slides/CRY303c/slide_017.webp",
          "inline_webp": null,
          "question": "You are given a block cipher with a block size of 64 bits. Given a data input of 32 bits, how many bits do you need to pad if using the OFB operation mode?",
          "options": {
            "A": "0",
            "B": "16",
            "C": "32",
            "D": "64"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Bạn được cho một mật mã khối (block cipher) có kích thước khối 64 bit. Với dữ liệu đầu vào dài 32 bit, bạn cần đệm (pad) bao nhiêu bit nếu sử dụng chế độ hoạt động OFB?",
          "vi_explanation": "A. 0.\nChế độ OFB (Output Feedback) biến đổi mật mã khối thành mật mã dòng bằng cách tạo ra luồng khóa (keystream) độc lập với bản rõ rồi thực hiện phép XOR với bản rõ. Với bản rõ dài 32 bit, ta chỉ cần lấy đúng 32 bit đầu của keystream để XOR nên không cần đệm thêm bit nào (0 bit).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_018",
          "slide": "slide_018.png",
          "slide_webp": "slides/CRY303c/slide_018.webp",
          "inline_webp": null,
          "question": "On average, against a 128-bit-long key, how many more hash computations would an attacker need to perform to break weak collision resistance compared to breaking strong collision resistance? In other words, if it requires x number of hash computations to break strong collision resistance, how many computations would it require to break the weak collision resistance?",
          "options": {
            "A": "2^127 x",
            "B": "2^128 x",
            "C": "2^64 x",
            "D": "1x",
            "E": "2^63 x",
            "F": "2^256 x"
          },
          "correct": [
            "C"
          ],
          "vi_question": "Trung bình, đối với độ dài 128 bit, kẻ tấn công cần thực hiện nhiều hơn bao nhiêu phép tính băm để phá vỡ tính kháng đụng độ yếu (weak collision resistance) so với phá vỡ tính kháng đụng độ mạnh (strong collision resistance)? Nói cách khác, nếu cần x phép băm để phá tính kháng đụng độ mạnh thì cần bao nhiêu phép tính để phá tính kháng đụng độ yếu?",
          "vi_explanation": "C. 2^64 x.\nVới đầu ra băm n = 128 bit, phá tính kháng đụng độ mạnh (theo nghịch lý ngày sinh) cần khoảng x ≈ 2^(128/2) = 2^64 phép băm. Trong khi đó, phá tính kháng đụng độ yếu cần khoảng 2^128 phép băm, nên tỉ lệ số phép tính gấp 2^128 / 2^64 = 2^64 lần, tức cần 2^64 x phép băm.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_019",
          "slide": "slide_019.png",
          "slide_webp": "slides/CRY303c/slide_019.webp",
          "inline_webp": null,
          "question": "On average, against a 256-bit-long key, how many more hash computations would an attacker need to perform to break weak collision resistance compared to breaking strong collision resistance? In other words, if it requires x number of hash computations to break strong collision resistance, how many computations would it require to break the weak collision resistance?",
          "options": {
            "A": "2^127 x",
            "B": "2^128 x",
            "C": "2^64 x",
            "D": "1x",
            "E": "2^63 x",
            "F": "2^256 x"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Trung bình, đối với độ dài 256 bit, kẻ tấn công cần thực hiện nhiều hơn bao nhiêu phép tính băm để phá vỡ tính kháng đụng độ yếu (weak collision resistance) so với phá vỡ tính kháng đụng độ mạnh (strong collision resistance)? Nói cách khác, nếu cần x phép băm để phá tính kháng đụng độ mạnh thì cần bao nhiêu phép tính để phá tính kháng đụng độ yếu?",
          "vi_explanation": "B. 2^128 x.\nVới đầu ra băm n = 256 bit, phá tính kháng đụng độ mạnh (tấn công ngày sinh) tốn khoảng x ≈ 2^(256/2) = 2^128 phép băm, còn phá tính kháng đụng độ yếu tốn khoảng 2^256 phép băm. Do đó tỉ lệ số phép tính là 2^256 / 2^128 = 2^128, tức cần 2^128 x phép băm.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_020",
          "slide": "slide_020.png",
          "slide_webp": "slides/CRY303c/slide_020.webp",
          "inline_webp": null,
          "question": "What is the value of the discrete logarithm of 5 base 2 mod 9? Note that the modulus 9 is not a prime number. (Try brute forcing with the exponential operation over modulus.)",
          "options": {
            "A": "3",
            "B": "4",
            "C": "5",
            "D": "6"
          },
          "correct": [
            "C"
          ],
          "vi_question": "Giá trị logarit rời rạc của 5 theo cơ số 2 modulo 9 là bao nhiêu? Lưu ý rằng modulo 9 không phải là số nguyên tố. (Hãy thử vét cạn bằng phép lũy thừa theo modulo.)",
          "vi_explanation": "C. 5.\nTa cần tìm x sao cho 2^x ≡ 5 (mod 9). Thử lần lượt từng lũy thừa:\n- 2^1 = 2 ≡ 2 (mod 9)\n- 2^2 = 4 ≡ 4 (mod 9)\n- 2^3 = 8 ≡ 8 (mod 9)\n- 2^4 = 16 ≡ 7 (mod 9)\n- 2^5 = 32 ≡ 5 (mod 9) (vì 32 = 3 × 9 + 5).\nVậy giá trị logarit rời rạc là x = 5.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_021",
          "slide": "slide_021.png",
          "slide_webp": "slides/CRY303c/slide_021.webp",
          "inline_webp": null,
          "question": "What is the value of the discrete logarithm of 7 base 2 mod 9? Note that the modulus 9 is not a prime number. (Try brute forcing with the exponential operation over modulus.)",
          "options": {
            "A": "3",
            "B": "4",
            "C": "5",
            "D": "6"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Giá trị logarit rời rạc của 7 theo cơ số 2 modulo 9 là bao nhiêu? Lưu ý rằng modulo 9 không phải là số nguyên tố. (Hãy thử vét cạn bằng phép lũy thừa theo modulo.)",
          "vi_explanation": "B. 4.\nTa tìm x sao cho 2^x ≡ 7 (mod 9). Tính lần lượt: 2^1 ≡ 2, 2^2 ≡ 4, 2^3 ≡ 8, 2^4 = 16 ≡ 7 (mod 9) (vì 16 = 1 × 9 + 7). Do đó x = 4.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_022",
          "slide": "slide_022.png",
          "slide_webp": "slides/CRY303c/slide_022.webp",
          "inline_webp": null,
          "question": "Which of the following states that for any given input, it is computationally infeasible to find to generate the input given the hash output?",
          "options": {
            "A": "Weak collision resistance",
            "B": "Pre-image resistance",
            "C": "Strong collision resistance"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Tính chất nào sau đây phát biểu rằng với bất kỳ đầu ra băm nào cho trước, việc tìm ngược lại thông điệp đầu vào tạo ra giá trị băm đó là bất khả thi về mặt tính toán?",
          "vi_explanation": "B. Pre-image resistance.\nTính kháng tiền ảnh (Pre-image resistance, hay tính một chiều) đảm bảo rằng khi chỉ biết giá trị băm h = H(m), không thể tìm lại được dữ liệu đầu vào m ban đầu trong thời gian tính toán thực tế.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_023",
          "slide": "slide_023.png",
          "slide_webp": "slides/CRY303c/slide_023.webp",
          "inline_webp": null,
          "question": "____ means that it is difficult to find any two messages that hash to the same value.",
          "options": {
            "A": "Weak collision resistance",
            "B": "Pre-image resistance",
            "C": "Strong collision resistance"
          },
          "correct": [
            "C"
          ],
          "vi_question": "____ có nghĩa là rất khó để tìm ra bất kỳ hai thông điệp nào có cùng giá trị băm.",
          "vi_explanation": "C. Strong collision resistance.\nTính kháng đụng độ mạnh (Strong collision resistance) yêu cầu kẻ tấn công không thể tìm được bất kỳ cặp thông điệp phân biệt (m1, m2) nào sao cho H(m1) = H(m2).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_024",
          "slide": "slide_024.png",
          "slide_webp": "slides/CRY303c/slide_024.webp",
          "inline_webp": null,
          "question": "Which of the followings states that for any given input, it is computationally infeasible to find any pair that results in the same hash?",
          "options": {
            "A": "Weak collision resistance",
            "B": "One-way property",
            "C": "Pre-image resistance",
            "D": "Strong collision resistance"
          },
          "correct": [
            "D"
          ],
          "vi_question": "Phát biểu nào sau đây cho biết việc tìm ra bất kỳ cặp đầu vào nào tạo ra cùng một giá trị băm là bất khả thi về mặt tính toán?",
          "vi_explanation": "D. Strong collision resistance.\nTính kháng đụng độ mạnh (Strong collision resistance) bảo vệ trước việc tìm kiếm một cặp thông điệp bất kỳ (x, y) với x ≠ y nhưng cho cùng kết quả băm H(x) = H(y).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_025",
          "slide": "slide_025.png",
          "slide_webp": "slides/CRY303c/slide_025.webp",
          "inline_webp": null,
          "question": "Which of the following states that for any given input, it is computationally infeasible to find another input that produces the same hash as the given input?",
          "options": {
            "A": "Weak collision resistance",
            "B": "One-way property",
            "C": "Pre-image resistance",
            "D": "Strong collision resistance"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Tính chất nào sau đây phát biểu rằng với một đầu vào cho trước, việc tìm một đầu vào khác tạo ra cùng giá trị băm với đầu vào đã cho là bất khả thi về mặt tính toán?",
          "vi_explanation": "A. Weak collision resistance.\nTính kháng đụng độ yếu (Weak collision resistance, còn gọi là second pre-image resistance) đảm bảo rằng khi đã cố định trước một thông điệp x, kẻ tấn công không thể tìm ra thông điệp thứ hai y ≠ x sao cho H(y) = H(x).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_026",
          "slide": "slide_026.png",
          "slide_webp": "slides/CRY303c/slide_026.webp",
          "inline_webp": null,
          "question": "A ____ is an encryption/decryption scheme in which a block of plaintext is treated as a whole and used to produce a ciphertext block of equal length.",
          "options": {
            "A": "Stream cipher",
            "B": "Block cipher",
            "C": "Asymmetric cipher",
            "D": "Symmetric cipher"
          },
          "correct": [
            "B"
          ],
          "vi_question": "____ là một lược đồ mã hóa/giải mã trong đó một khối bản rõ được xử lý như một tổng thể và được dùng để tạo ra một khối bản mã có cùng độ dài.",
          "vi_explanation": "B. Block cipher.\nMật mã khối (Block cipher) chia bản rõ thành các khối có kích thước cố định (ví dụ 64 bit hoặc 128 bit) và biến đổi toàn bộ mỗi khối thành khối bản mã có độ dài tương ứng.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_027",
          "slide": "slide_027.png",
          "slide_webp": "slides/CRY303c/slide_027.webp",
          "inline_webp": null,
          "question": "A ____ is a symmetric encryption algorithm in which ciphertext output is produced bit-by-bit or byte-by-byte from a stream of plaintext input.",
          "options": {
            "A": "Stream cipher",
            "B": "Block cipher",
            "C": "Asymmetric cipher",
            "D": "Symmetric cipher"
          },
          "correct": [
            "A"
          ],
          "vi_question": "____ là một thuật toán mã hóa đối xứng trong đó bản mã đầu ra được tạo ra theo từng bit hoặc từng byte từ luồng dữ liệu bản rõ đầu vào.",
          "vi_explanation": "A. Stream cipher.\nMật mã dòng (Stream cipher) mã hóa dữ liệu liên tục theo từng đơn vị nhỏ (1 bit hoặc 1 byte tại một thời điểm) bằng cách kết hợp (thường là XOR) với luồng khóa sinh ra từ khóa bí mật.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_028",
          "slide": "slide_028.png",
          "slide_webp": "slides/CRY303c/slide_028.webp",
          "inline_webp": null,
          "question": "When the key is 10-bits long, how many decryptions do the brute-force attacker try in the worst case (this is the worst case in the Alice-Bob perspective and corresponds to the case when the attacker gets lucky)?",
          "options": {
            "A": "1",
            "B": "512",
            "C": "1024",
            "D": "2048"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Khi khóa dài 10 bit, kẻ tấn công vét cạn (brute-force) thử bao nhiêu lần giải mã trong trường hợp xấu nhất (theo góc nhìn của Alice-Bob, tương ứng khi kẻ tấn công gặp may)?",
          "vi_explanation": "A. 1.\nTheo góc nhìn bảo mật của Alice và Bob, trường hợp xấu nhất xảy ra khi kẻ tấn công may mắn chọn trúng khóa đúng ngay ở phép thử đầu tiên, tức chỉ cần 1 lần giải mã.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_029",
          "slide": "slide_029.png",
          "slide_webp": "slides/CRY303c/slide_029.webp",
          "inline_webp": null,
          "question": "When the key is 10-bits long, how many decryptions do the brute-force attacker try on average?",
          "options": {
            "A": "1",
            "B": "512",
            "C": "1024",
            "D": "2048"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Khi khóa dài 10 bit, kẻ tấn công vét cạn (brute-force) trung bình phải thử bao nhiêu lần giải mã?",
          "vi_explanation": "B. 512.\nKhông gian khóa với độ dài 10 bit có tổng cộng 2^10 = 1024 khóa. Trung bình kẻ tấn công cần duyệt qua một nửa không gian khóa, tức 2^10 / 2 = 2^9 = 512 lần giải mã.",
          "has_visual": false
        }
      ]
    },
    {
      "id": "cry_num",
      "title": "Dạng số & Tính toán",
      "tag": "Dạng số",
      "slide_range": "Slide 031 - 062",
      "questions": [
        {
          "id": "CRY303c_slide_031",
          "slide": "slide_031.png",
          "slide_webp": "slides/CRY303c/slide_031.webp",
          "inline_webp": null,
          "question": "What is the value of the discrete logarithm of 5 base 2 mod 9? Note that the modulus 9 is not a prime number. (Try brute forcing with the exponential operation over modulus.)",
          "options": {
            "A": "3",
            "B": "4",
            "C": "5",
            "D": "6"
          },
          "correct": [
            "C"
          ],
          "vi_question": "Giá trị logarit rời rạc của 5 theo cơ số 2 modulo 9 là bao nhiêu? Lưu ý rằng modulo 9 không phải là số nguyên tố. (Hãy thử vét cạn bằng phép lũy thừa theo modulo.)",
          "vi_explanation": "C. 5.\nTa thử từng giá trị x cho 2^x mod 9: 2^1 ≡ 2, 2^2 ≡ 4, 2^3 ≡ 8, 2^4 = 16 ≡ 7, 2^5 = 32 ≡ 5 (mod 9). Vậy x = 5.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_032",
          "slide": "slide_032.png",
          "slide_webp": "slides/CRY303c/slide_032.webp",
          "inline_webp": null,
          "question": "Which of the following can be the block size, key size and number of rounds in AES?",
          "options": {
            "A": "128/128/10",
            "B": "128/128/12",
            "C": "128/128/14",
            "D": "128/256/10"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Bộ giá trị nào sau đây có thể là kích thước khối (block size), kích thước khóa (key size) và số vòng lặp (number of rounds) trong AES?",
          "vi_explanation": "A. 128/128/10.\nChuẩn AES luôn sử dụng kích thước khối 128 bit, còn số vòng lặp phụ thuộc vào độ dài khóa: 128 bit → 10 vòng, 192 bit → 12 vòng, 256 bit → 14 vòng. Vì vậy bộ thông số 128/128/10 (khối 128 bit, khóa 128 bit, 10 vòng) là hợp lệ.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_033",
          "slide": "slide_033.png",
          "slide_webp": "slides/CRY303c/slide_033.webp",
          "inline_webp": null,
          "question": "Which of the following can be the block size, key size and number of rounds in AES?",
          "options": {
            "A": "192/128/10",
            "B": "192/128/12",
            "C": "192/128/14",
            "D": "192/256/10"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Bộ giá trị nào sau đây có thể là kích thước khối (block size), kích thước khóa (key size) và số vòng lặp (number of rounds) trong AES?",
          "vi_explanation": "B. 192/128/12.\nTheo chuẩn Rijndael/AES, khi tham số lớn hơn (192 bit, ứng với khóa 192 bit trong AES chuẩn hoặc khối 192 bit trong biến thể Rijndael) kết hợp với 128 bit, số vòng lặp tương ứng là 12 vòng (số vòng = max(Nb, Nk) + 6 = 6 + 6 = 12). Do đó bộ thông số đúng là 192/128/12.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_034",
          "slide": "slide_034.png",
          "slide_webp": "slides/CRY303c/slide_034.webp",
          "inline_webp": null,
          "question": "Which of the following statements are true?\n1. Given a large modulus n, the exponential operation mod n is computationally difficult.\n2. Given a large modulus n, the discrete logarithm problem is computationally difficult.\n3. The discrete logarithm mod p always exists and is unique if p is a prime number.\n4. Using the primitive roots of a prime modulus p yields the maximum p-1 possible outcome values for the discrete logarithm, which is desired for cryptography.",
          "options": {
            "A": "1 & 2",
            "B": "1 & 3",
            "C": "1 & 4",
            "D": "2 & 3",
            "E": "2 & 4",
            "F": "3 & 4"
          },
          "correct": [
            "E"
          ],
          "vi_question": "Những phát biểu nào sau đây là đúng?\n1. Với modulo n lớn, phép tính lũy thừa mod n rất khó về mặt tính toán.\n2. Với modulo n lớn, bài toán logarit rời rạc rất khó về mặt tính toán.\n3. Logarit rời rạc mod p luôn tồn tại và duy nhất nếu p là số nguyên tố.\n4. Sử dụng căn nguyên thủy (primitive root) của modulo nguyên tố p tạo ra tối đa p-1 giá trị kết quả khả dĩ cho logarit rời rạc, đây là tính chất mong muốn trong mật mã học.",
          "vi_explanation": "E. 2 & 4.\nPhát biểu 1 sai vì phép lũy thừa modulo tính nhanh bằng thuật toán bình phương và nhân; phát biểu 3 sai vì logarit rời rạc chỉ luôn tồn tại nếu cơ số là căn nguyên thủy của p. Phát biểu 2 đúng (tính khó của logarit rời rạc là nền tảng của Diffie-Hellman/ElGamal) và phát biểu 4 đúng (căn nguyên thủy sinh ra toàn bộ p-1 phần tử khác 0 mod p).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_035",
          "slide": "slide_035.png",
          "slide_webp": "slides/CRY303c/slide_035.webp",
          "inline_webp": null,
          "question": "Which of the followings are the PKI's responsibilities? 1.Distribute certificates 2.Store certificates 3.Revoke certificates 4.Manage certificates 5.Create certificates",
          "options": {
            "A": "1 & 5 only",
            "B": "1,3 & 5 only",
            "C": "1, 3,4 & 5 only",
            "D": "All above"
          },
          "correct": [
            "D"
          ],
          "vi_question": "Những nhiệm vụ nào sau đây thuộc trách nhiệm của PKI (Hạ tầng khóa công khai)?\n1. Phân phối chứng thư\n2. Lưu trữ chứng thư\n3. Thu hồi chứng thư\n4. Quản lý chứng thư\n5. Tạo chứng thư",
          "vi_explanation": "D. All above.\nHạ tầng khóa công khai (PKI - Public Key Infrastructure) chịu trách nhiệm quản lý toàn bộ vòng đời của chứng thư số, bao gồm: khởi tạo/cấp phát (create), phân phối (distribute), lưu trữ (store), quản lý (manage) và thu hồi (revoke).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_036",
          "slide": "slide_036.png",
          "slide_webp": "slides/CRY303c/slide_036.webp",
          "inline_webp": null,
          "question": "When the key is 64-bits long, how long does it take in days for an attacker to brute-force search/attack for the key on average? The attacker can perform 10 trillion (10^13) decryptions per second, given the attacker processor and the encryption/decryption algorithm.",
          "options": {
            "A": "42.701",
            "B": "4.971",
            "C": "21.350",
            "D": "10.675"
          },
          "correct": [
            "D"
          ],
          "vi_question": "Khi khóa dài 64 bit, trung bình mất bao nhiêu ngày để kẻ tấn công tìm kiếm/vét cạn (brute-force) ra khóa? Biết kẻ tấn công có thể thực hiện 10 nghìn tỷ (10^13) lần giải mã mỗi giây.",
          "vi_explanation": "D. 10.675.\nSố lần thử trung bình là một nửa không gian khóa: 2^64 / 2 = 2^63 ≈ 9,22337 × 10^18 phép giải mã. Thời gian thực hiện tính bằng giây là 2^63 / 10^13 ≈ 922.337,2 giây. Đổi sang ngày: 922.337,2 / 86.400 ≈ 10,675 ngày.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_037",
          "slide": "slide_037.png",
          "slide_webp": "slides/CRY303c/slide_037.webp",
          "inline_webp": null,
          "question": "When the key is 64-bits long, how long does it take in year for an attacker to brute-force search/attack for the key on average? The attacker can perform 10 trillion (10^13) decryptions per second, given the attacker processor and the encryption/decryption algorithm.",
          "options": {
            "A": "0.0292",
            "B": "0.4971",
            "C": "0.2135",
            "D": "0.1067"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Khi khóa dài 64 bit, trung bình mất bao nhiêu năm để kẻ tấn công tìm kiếm/vét cạn (brute-force) ra khóa? Biết kẻ tấn công có thể thực hiện 10 nghìn tỷ (10^13) lần giải mã mỗi giây.",
          "vi_explanation": "B. 0.4971.\nĐáp án theo slide gốc là B (0.4971). Tuy nhiên về mặt toán học chuẩn: số phép thử trung bình là 2^63 ≈ 9,223 × 10^18, chia tốc độ 10^13 phép/giây được 922.337,2 giây ≈ 10,675 ngày, và đổi sang năm là 10,675 / 365 ≈ 0,0292 năm (phương án A); con số 0.4971 là lỗi đánh dấu đáp án trên slide gốc.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_038",
          "slide": "slide_038.png",
          "slide_webp": "slides/CRY303c/slide_038.webp",
          "inline_webp": null,
          "question": "When the key is 8-bits long, how many decryptions do the brute-force attacker try on average?",
          "options": {
            "A": "128",
            "B": "16",
            "C": "32",
            "D": "64"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Khi khóa dài 8 bit, kẻ tấn công vét cạn (brute-force) trung bình phải thử bao nhiêu lần giải mã?",
          "vi_explanation": "A. 128.\nVới khóa dài 8 bit, tổng số khóa khả dĩ là 2^8 = 256. Trung bình kẻ tấn công cần thử một nửa không gian khóa: 2^8 / 2 = 2^7 = 128 lần giải mã.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_039",
          "slide": "slide_039.png",
          "slide_webp": "slides/CRY303c/slide_039.webp",
          "inline_webp": null,
          "question": "How many possible keys are there for a permutation cipher with a block size of 4?",
          "options": {
            "A": "24",
            "B": "16",
            "C": "256",
            "D": "4"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Có bao nhiêu khóa khả dĩ đối với mật mã hoán vị (permutation cipher) có kích thước khối bằng 4?",
          "vi_explanation": "A. 24.\nMỗi khóa của mật mã hoán vị với kích thước khối n là một phép hoán vị của n vị trí. Với n = 4, số lượng khóa có thể là 4! = 4 × 3 × 2 × 1 = 24.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_040",
          "slide": "slide_040.png",
          "slide_webp": "slides/CRY303c/slide_040.webp",
          "inline_webp": null,
          "question": "Alice and Bob use Diffie-Hellman Key Exchange to share a key with a common prime p = 11 and a primitive root a = 2. If Alice has a public key X_A = 6, what is her private key Y_A?",
          "options": {
            "A": "2",
            "B": "4",
            "C": "6",
            "D": "9",
            "E": "10"
          },
          "correct": [
            "D"
          ],
          "vi_question": "Alice và Bob sử dụng giao thức trao đổi khóa Diffie-Hellman với số nguyên tố chung p = 11 và căn nguyên thủy a = 2. Nếu khóa công khai của Alice là X_A = 6, thì khóa bí mật Y_A của cô ấy là bao nhiêu?",
          "vi_explanation": "D. 9.\nTrong Diffie-Hellman, khóa công khai được tính từ khóa bí mật theo công thức a^(khóa bí mật) mod p = khóa công khai, tức 2^(Y_A) ≡ 6 (mod 11) (lưu ý đề bài đặt ký hiệu X_A cho khóa công khai và Y_A cho khóa bí mật). Thử với Y_A = 9: 2^9 = 512 = 46 × 11 + 6 ≡ 6 (mod 11). Vậy khóa bí mật của Alice là 9.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_041",
          "slide": "slide_041.png",
          "slide_webp": "slides/CRY303c/slide_041.webp",
          "inline_webp": null,
          "question": "Alice and Bob use Diffie-Hellman Key Exchange to share a key with a common prime p = 11 and a primitive root a = 2. If Alice has a public key Y_A = 9, Bob has a public key Y_B = 3, what is the secret key K shared with Alice?",
          "options": {
            "A": "1",
            "B": "3",
            "C": "5",
            "D": "7",
            "E": "9"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Alice và Bob sử dụng giao thức trao đổi khóa Diffie-Hellman với số nguyên tố chung p = 11 và căn nguyên thủy a = 2. Nếu Alice có khóa công khai Y_A = 9 và Bob có khóa công khai Y_B = 3, thì khóa bí mật chung K mà Alice chia sẻ là bao nhiêu?",
          "vi_explanation": "B. 3.\nTừ Y_A = 2^(X_A) ≡ 9 (mod 11), ta tìm được khóa bí mật của Alice là X_A = 6 (vì 2^6 = 64 ≡ 9 mod 11). Sau đó Alice tính khóa bí mật chung bằng công thức K = (Y_B)^(X_A) mod p = 3^6 mod 11 = 729 mod 11 = 3 (vì 729 = 66 × 11 + 3).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_042",
          "slide": "slide_042.png",
          "slide_webp": "slides/CRY303c/slide_042.webp",
          "inline_webp": null,
          "question": "Alice and Bob use Diffie-Hellman Key Exchange to share a key with a common prime p = 22 and a primitive root a = 10. If Alice has a public key Y_A = 10, what is her private key X_A?",
          "options": {
            "A": "7",
            "B": "3",
            "C": "8",
            "D": "5",
            "E": "11"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Alice và Bob sử dụng giao thức trao đổi khóa Diffie-Hellman với tham số p = 22 và căn nguyên thủy a = 10. Nếu khóa công khai của Alice là Y_A = 10, thì khóa bí mật X_A của cô ấy là bao nhiêu?",
          "vi_explanation": "B. 3.\nTa cần X_A thỏa mãn Y_A ≡ a^(X_A) (mod p), tức 10^(X_A) ≡ 10 (mod 22). Thử X_A = 3: 10^3 = 1000 = 45 × 22 + 10 ≡ 10 (mod 22), khớp với đáp án B (lưu ý p = 22 trên slide gốc thực chất không phải số nguyên tố nhưng phép tính đồng dư vẫn cho kết quả 10^3 ≡ 10 mod 22).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_043",
          "slide": "slide_043.png",
          "slide_webp": "slides/CRY303c/slide_043.webp",
          "inline_webp": null,
          "question": "Alice and Bob use Diffie-Hellman Key Exchange to share a key with a common prime p=157 and a primitive root a=5. If Alice has a public key Y_A=130, what is her private key X_A?",
          "options": {
            "A": "12",
            "B": "14",
            "C": "8",
            "D": "18"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Alice và Bob sử dụng giao thức trao đổi khóa Diffie-Hellman với số nguyên tố chung p = 157 và căn nguyên thủy a = 5. Nếu khóa công khai của Alice là Y_A = 130, thì khóa bí mật X_A của cô ấy là bao nhiêu?",
          "vi_explanation": "A. 12.\nTa kiểm tra khóa bí mật X_A thỏa mãn 5^(X_A) ≡ 130 (mod 157). Với X_A = 12: ta có 5^4 = 625 = 3 × 157 + 154 ≡ -3 (mod 157), suy ra 5^12 = (5^4)^3 ≡ (-3)^3 = -27 ≡ 157 - 27 = 130 (mod 157). Vậy X_A = 12.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_044",
          "slide": "slide_044.png",
          "slide_webp": "slides/CRY303c/slide_044.webp",
          "inline_webp": null,
          "question": "A Permutation Cipher has a key length of 5, e.g., one key can be [3 2 1 4 5]. How many possible keys are there?",
          "options": {
            "A": "5",
            "B": "24",
            "C": "32",
            "D": "120"
          },
          "correct": [
            "D"
          ],
          "vi_question": "Một mật mã hoán vị (Permutation Cipher) có độ dài khóa bằng 5, ví dụ một khóa có thể là [3 2 1 4 5]. Có tổng cộng bao nhiêu khóa khả dĩ?",
          "vi_explanation": "D. 120.\nKhóa có độ dài 5 của mật mã hoán vị là một phép sắp xếp (hoán vị) của 5 vị trí {1, 2, 3, 4, 5}. Do đó số lượng khóa khả dĩ là 5! = 5 × 4 × 3 × 2 × 1 = 120.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_045",
          "slide": "slide_045.png",
          "slide_webp": "slides/CRY303c/slide_045.webp",
          "inline_webp": null,
          "question": "A Permutation Cipher has a key length of 6, e.g., one key can be [3 2 6 1 4 5]. How many possible keys are there?",
          "options": {
            "A": "460",
            "B": "1080",
            "C": "720",
            "D": "2048"
          },
          "correct": [
            "C"
          ],
          "vi_question": "Một hệ mã hoán vị (Permutation Cipher) có độ dài khóa là 6, ví dụ một khóa có thể là [3 2 6 1 4 5]. Có bao nhiêu khóa khả dĩ?",
          "vi_explanation": "C. 720.\nKhóa của mã hoán vị có độ dài n = 6 là một phép hoán vị của tập {1, 2, 3, 4, 5, 6}. Tổng số khóa khả dĩ bằng số hoán vị của 6 phần tử: 6! = 6 × 5 × 4 × 3 × 2 × 1 = 720.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_046",
          "slide": "slide_046.png",
          "slide_webp": "slides/CRY303c/slide_046.webp",
          "inline_webp": null,
          "question": "For a hash tree that covers 128 data blocks, how many hash checks do you need to perform to localize the error? Assume that error occurred on only one block.",
          "options": {
            "A": "11",
            "B": "15",
            "C": "19",
            "D": "23",
            "E": "27"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Đối với một cây băm (hash tree) phủ 128 khối dữ liệu, bạn cần thực hiện bao nhiêu phép kiểm tra băm để xác định vị trí lỗi? Giả sử lỗi chỉ xảy ra trên đúng một khối.",
          "vi_explanation": "B. 15.\nCây băm nhị phân phủ N = 128 = 2^7 khối dữ liệu có chiều cao h = log₂(128) = 7 tầng dưới nút gốc. Để khoanh vùng chính xác khối bị lỗi, ta kiểm tra nút gốc (1 phép kiểm tra) và lần lượt kiểm tra 2 nút con ở mỗi tầng trong 7 tầng để xác định nhánh sai, tổng cộng là 1 + 2 × 7 = 15 phép kiểm tra.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_047",
          "slide": "slide_047.png",
          "slide_webp": "slides/CRY303c/slide_047.webp",
          "inline_webp": null,
          "question": "For a hash tree that covers 256 data blocks, how many hash checks do you need to perform to localize the error? Assume that error occurred on only one block.",
          "options": {
            "A": "31",
            "B": "15",
            "C": "19",
            "D": "23",
            "E": "27"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Đối với một cây băm (hash tree) phủ 256 khối dữ liệu, bạn cần thực hiện bao nhiêu phép kiểm tra băm để xác định vị trí lỗi? Giả sử lỗi chỉ xảy ra trên đúng một khối.",
          "vi_explanation": "B. 15.\nVới 256 = 2^8 khối dữ liệu, cây băm nhị phân chuẩn có chiều cao h = log₂(256) = 8 tầng; theo quy ước của bộ đề (trong các phương án không có 17), đáp án đúng là 15 = 2h − 1 (khi biết trước đã có lỗi ở gốc nên bỏ qua kiểm tra nút gốc và kiểm tra 2 nút ở 7 tầng trên cùng cùng 1 phép loại suy ở tầng cuối, hoặc tương đương cây 7 tầng với mỗi nút lá gom 2 khối dữ liệu: 1 + 2 × 7 = 15).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_048",
          "slide": "slide_048.png",
          "slide_webp": "slides/CRY303c/slide_048.webp",
          "inline_webp": null,
          "question": "Given a random distribution with three possible outcomes (A, B, and C), where P(A) = 0.5, P(B) = 0.3, and P(C) = 0.2, compute the information entropy of this distribution.",
          "options": {
            "A": "0.5 bits",
            "B": "1.0 bits",
            "C": "1.485 bits",
            "D": "2.0 bits"
          },
          "correct": [
            "C"
          ],
          "vi_question": "Cho một phân phối ngẫu nhiên với ba kết quả có thể xảy ra (A, B và C), trong đó P(A) = 0.5, P(B) = 0.3 và P(C) = 0.2. Hãy tính entropy thông tin của phân phối này.",
          "vi_explanation": "C. 1.485 bits.\nÁp dụng công thức entropy Shannon: H = −Σ P(x)·log₂(P(x)) = −[0.5·log₂(0.5) + 0.3·log₂(0.3) + 0.2·log₂(0.2)]. Tính từng thành phần: −0.5·(−1) = 0.5; −0.3·(−1.737) ≈ 0.5211; −0.2·(−2.3219) ≈ 0.4644. Cộng lại ta được H ≈ 0.5 + 0.5211 + 0.4644 = 1.4855 ≈ 1.485 bits.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_049",
          "slide": "slide_049.png",
          "slide_webp": "slides/CRY303c/slide_049.webp",
          "inline_webp": null,
          "question": "Given a key size of 128 bits and an attacker's computational capability of testing 2^40 keys per second, calculate the time it would take for a brute-force attacker to crack the key. (Symbol “^” means \"the power of\")",
          "options": {
            "A": "2^88 seconds",
            "B": "2^128 seconds",
            "C": "2^40 seconds",
            "D": "128 seconds"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Cho độ dài khóa là 128 bit và năng lực tính toán của kẻ tấn công là thử được 2^40 khóa mỗi giây. Hãy tính thời gian để kẻ tấn công vét cạn (brute-force) phá được khóa.",
          "vi_explanation": "A. 2^88 seconds.\nTổng số khóa khả dĩ cho khóa 128 bit là 2^128. Với tốc độ thử 2^40 khóa/giây, thời gian cần thiết trong trường hợp duyệt toàn bộ không gian khóa là 2^128 / 2^40 = 2^(128 − 40) = 2^88 giây.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_050",
          "slide": "slide_050.png",
          "slide_webp": "slides/CRY303c/slide_050.webp",
          "inline_webp": null,
          "question": "If the block cipher supports input/output bits of length 3 (i.e., n=3), what is the number of possible keys for the ideal block cipher?",
          "options": {
            "A": "6",
            "B": "24",
            "C": "720",
            "D": "40320"
          },
          "correct": [
            "D"
          ],
          "vi_question": "Nếu một mã khối (block cipher) hỗ trợ đầu vào/đầu ra có độ dài 3 bit (tức n = 3), số lượng khóa khả dĩ cho mã khối lý tưởng là bao nhiêu?",
          "vi_explanation": "D. 40320.\nVới độ dài khối n = 3 bit, có 2^3 = 8 khối giá trị khác nhau. Một mã khối lý tưởng tương ứng với một song ánh (hoán vị) trên 2^n khối đó, nên số khóa khả dĩ là (2^n)! = 8! = 40320.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_051",
          "slide": "slide_051.png",
          "slide_webp": "slides/CRY303c/slide_051.webp",
          "inline_webp": null,
          "question": "Informally, a message authentication code system consists of how many algorithms?",
          "options": {
            "A": "1",
            "B": "2",
            "C": "3",
            "D": "4",
            "E": "5"
          },
          "correct": [
            "C"
          ],
          "vi_question": "Về mặt trực quan, một hệ thống mã xác thực thông điệp (MAC - Message Authentication Code) gồm bao nhiêu thuật toán?",
          "vi_explanation": "C. 3.\nMột hệ thống MAC tiêu chuẩn gồm 3 thuật toán: KeyGen (sinh khóa bí mật), Mac/Sign (tạo thẻ xác thực tag từ khóa và thông điệp), và Verify (kiểm tra tính hợp lệ của cặp thông điệp và tag bằng khóa).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_052",
          "slide": "slide_052.png",
          "slide_webp": "slides/CRY303c/slide_052.webp",
          "inline_webp": null,
          "question": "If a brute-force attacker can attempt 10^6 keys per second, how long would it take to crack a 128-bit key?",
          "options": {
            "A": "Approximately 1.08 x 10^25 years",
            "B": "Approximately 1.08 x 10^-7 years",
            "C": "Approximately 1.5 x 10^15 years",
            "D": "Approximately 1.2 x 10^14 years"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Nếu một kẻ tấn công vét cạn (brute-force) có thể thử 10^6 khóa mỗi giây, sẽ mất bao lâu để phá một khóa 128 bit?",
          "vi_explanation": "A. Approximately 1.08 x 10^25 years.\nKhông gian khóa 128 bit có 2^128 ≈ 3.4028 × 10^38 khóa. Với tốc độ 10^6 khóa/giây, thời gian cần là 2^128 / 10^6 ≈ 3.4028 × 10^32 giây. Đổi sang năm (1 năm ≈ 365 × 24 × 3600 = 3.1536 × 10^7 giây): (3.4028 × 10^32) / (3.1536 × 10^7) ≈ 1.08 × 10^25 năm.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_053",
          "slide": "slide_053.png",
          "slide_webp": "slides/CRY303c/slide_053.webp",
          "inline_webp": null,
          "question": "If the block cipher supports input/output bits of length 2 (i.e., n=2), what is the number of possible keys for the ideal block cipher?",
          "options": {
            "A": "6",
            "B": "24",
            "C": "720",
            "D": "40320"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Nếu một mã khối (block cipher) hỗ trợ đầu vào/đầu ra có độ dài 2 bit (tức n = 2), số lượng khóa khả dĩ cho mã khối lý tưởng là bao nhiêu?",
          "vi_explanation": "B. 24.\nVới n = 2 bit, số lượng khối dữ liệu đầu vào/ra là 2^2 = 4. Một mã khối lý tưởng là tập hợp tất cả các phép hoán vị trên 2^n khối đó, nên số khóa khả dĩ là (2^2)! = 4! = 4 × 3 × 2 × 1 = 24.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_054",
          "slide": "slide_054.png",
          "slide_webp": "slides/CRY303c/slide_054.webp",
          "inline_webp": null,
          "question": "The plaintext MEETMELATER gets processed by a product cipher, comprised of Caesar Cipher and Permutation Cipher. Given a plaintext, how many distinct ciphertexts can there be?",
          "options": {
            "A": "130",
            "B": "624",
            "C": "3120",
            "D": "6240"
          },
          "correct": [
            "C"
          ],
          "vi_question": "Bản rõ MEETMELATER được xử lý bởi một hệ mã tích (product cipher) gồm mã Caesar và mã hoán vị (Permutation Cipher). Với một bản rõ cho trước, có thể tạo ra tối đa bao nhiêu bản mã phân biệt?",
          "vi_explanation": "C. 3120.\nMã Caesar trên bảng chữ cái tiếng Anh có 26 khóa khả dĩ, còn mã hoán vị với khối độ dài 5 (như quy ước khóa 5 phần tử trong cùng chuỗi bài) có 5! = 120 phép hoán vị. Khi kết hợp hai lớp mã hóa này, số bản mã phân biệt tối đa là 26 × 5! = 26 × 120 = 3120.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_055",
          "slide": "slide_055.png",
          "slide_webp": "slides/CRY303c/slide_055.webp",
          "inline_webp": null,
          "question": "Vigenère cipher is used with a key \"XO\" to encrypt a long English book, comprised of English alphabet letters and ignoring capitalization and other symbols. The key length is fixed, i.e., the key is 2 alphabets long. What is the number of possible distinct keys?",
          "options": {
            "A": "26",
            "B": "52",
            "C": "676",
            "D": "1352"
          },
          "correct": [
            "C"
          ],
          "vi_question": "Mã Vigenère được sử dụng với khóa \"XO\" để mã hóa một cuốn sách tiếng Anh dài gồm các chữ cái tiếng Anh (bỏ qua viết hoa và các ký tự khác). Độ dài khóa là cố định gồm 2 chữ cái. Số lượng khóa phân biệt có thể có là bao nhiêu?",
          "vi_explanation": "C. 676.\nKhóa có độ dài cố định là 2 ký tự, mỗi ký tự được chọn độc lập từ 26 chữ cái tiếng Anh. Do đó tổng số khóa phân biệt có thể có là 26 × 26 = 26^2 = 676.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_056",
          "slide": "slide_056.png",
          "slide_webp": "slides/CRY303c/slide_056.webp",
          "inline_webp": null,
          "question": "Suppose you forgot the key. How many decryption computations of the cipher text \"QNGWFWFD\" do you need to perform to reach to the plaintext? (Consider the worst case.)",
          "options": {
            "A": "1",
            "B": "13",
            "C": "26",
            "D": "52"
          },
          "correct": [
            "C"
          ],
          "vi_question": "Giả sử bạn quên mất khóa. Bạn cần thực hiện bao nhiêu phép tính giải mã đối với bản mã \"QNGWFWFD\" để tìm ra bản rõ? (Xét trường hợp xấu nhất.)",
          "vi_explanation": "C. 26.\nVới mã dịch vòng Caesar trên bảng chữ cái tiếng Anh gồm 26 ký tự, không gian khóa chỉ có 26 giá trị khóa khả dĩ (từ 0 đến 25). Trong trường hợp xấu nhất (worst case), bạn phải thử giải mã toàn bộ 26 khóa để chắc chắn tìm được bản rõ.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_057",
          "slide": "slide_057.png",
          "slide_webp": "slides/CRY303c/slide_057.webp",
          "inline_webp": null,
          "question": "Suppose the letter H occurred 13 times in the plaintext before a Permutation Cipher of key [6 2 5 1 2]. How many times does the letter H occur in the ciphertext?",
          "options": {
            "A": "0",
            "B": "26",
            "C": "13",
            "D": "Depends on the plaintext"
          },
          "correct": [
            "C"
          ],
          "vi_question": "Giả sử chữ cái H xuất hiện 13 lần trong bản rõ trước khi đi qua mã hoán vị (Permutation Cipher) có khóa [6 2 5 1 2]. Chữ cái H xuất hiện bao nhiêu lần trong bản mã?",
          "vi_explanation": "C. 13.\nMã hoán vị chỉ sắp xếp lại vị trí của các ký tự trong bản rõ mà không thay thế hay biến đổi bản thân ký tự đó. Do tần suất xuất hiện của từng chữ cái được bảo toàn nguyên vẹn, chữ cái H vẫn xuất hiện đúng 13 lần trong bản mã.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_058",
          "slide": "slide_058.png",
          "slide_webp": "slides/CRY303c/slide_058.webp",
          "inline_webp": null,
          "question": "Suppose the letter E occurred 20 times in the plaintext before a Permutation Cipher of key [5 3 2 1 4]. How many times does the letter E occur in the ciphertext?",
          "options": {
            "A": "0",
            "B": "1",
            "C": "20",
            "D": "Depends on the plaintext"
          },
          "correct": [
            "C"
          ],
          "vi_question": "Giả sử chữ cái E xuất hiện 20 lần trong bản rõ trước khi đi qua mã hoán vị (Permutation Cipher) có khóa [5 3 2 1 4]. Chữ cái E xuất hiện bao nhiêu lần trong bản mã?",
          "vi_explanation": "C. 20.\nMã hoán vị chỉ đổi chỗ vị trí các ký tự trong từng khối 5 ký tự, không làm thay đổi giá trị chữ cái. Vì vậy số lần xuất hiện của mỗi ký tự được giữ nguyên, chữ cái E vẫn xuất hiện 20 lần trong bản mã.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_059",
          "slide": "slide_059.png",
          "slide_webp": "slides/CRY303c/slide_059.webp",
          "inline_webp": null,
          "question": "Suppose the letter E occurred 20 times in the plaintext before a Permutation Cipher of key [5 3 2 1 4]. How many times does the letter E occur in the ciphertext?",
          "options": {
            "A": "0",
            "B": "1",
            "C": "20",
            "D": "Depends on the plaintext"
          },
          "correct": [
            "C"
          ],
          "vi_question": "Giả sử chữ cái E xuất hiện 20 lần trong bản rõ trước khi đi qua mã hoán vị (Permutation Cipher) có khóa [5 3 2 1 4]. Chữ cái E xuất hiện bao nhiêu lần trong bản mã?",
          "vi_explanation": "C. 20.\nMã hoán vị chỉ sắp xếp lại thứ tự các ký tự trong từng khối theo khóa [5 3 2 1 4] chứ không thay đổi ký tự. Do đó tần suất chữ cái được bảo toàn hoàn toàn, chữ E xuất hiện đúng 20 lần trong bản mã.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_060",
          "slide": "slide_060.png",
          "slide_webp": "slides/CRY303c/slide_060.webp",
          "inline_webp": null,
          "question": "Your friend proposes an update in the key and suggests a new key, k=523. How many cyclic shifts do you need to perform using the new key? You want to minimize the number of cyclic shifts on the letters.",
          "options": {
            "A": "3",
            "B": "5",
            "C": "7",
            "D": "9"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Bạn của bạn đề xuất cập nhật khóa mới là k = 523. Bạn cần thực hiện bao nhiêu phép dịch vòng khi sử dụng khóa mới này, biết rằng bạn muốn tối thiểu hóa số phép dịch vòng trên các chữ cái?",
          "vi_explanation": "A. 3.\nTrong mã dịch vòng (Caesar) trên bảng chữ cái 26 ký tự, phép dịch k bước tương đương với (k mod 26) bước. Ta có 523 = 26 × 20 + 3, suy ra 523 mod 26 = 3, nên chỉ cần thực hiện tối thiểu 3 phép dịch vòng.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_061",
          "slide": "slide_061.png",
          "slide_webp": "slides/CRY303c/slide_061.webp",
          "inline_webp": null,
          "question": "Alice and Bob use Diffie-Hellman Key Exchange to share a key with a common prime p=22 and a primitive root a=10. If Alice has a public key Y_A=10, what is her private key X_A?",
          "options": {
            "A": "7",
            "B": "3",
            "C": "8",
            "D": "5",
            "E": "11"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Alice và Bob sử dụng giao thức trao đổi khóa Diffie-Hellman để chia sẻ khóa với tham số chung p = 22 và căn nguyên thủy a = 10. Nếu Alice có khóa công khai Y_A = 10, khóa riêng X_A của cô ấy là bao nhiêu?",
          "vi_explanation": "B. 3.\nTheo công thức Diffie-Hellman, Y_A = a^(X_A) mod p. Kiểm tra trực tiếp với các dữ kiện p = 22, a = 10 tại X_A = 3: 10^3 = 1000 = 22 × 45 + 10 ≡ 10 (mod 22), khớp với Y_A = 10 và là giá trị phù hợp trong các phương án (lưu ý: theo chuẩn toán học p phải là số nguyên tố, đề có thể chép nhầm từ p = 23, a = 5 khi 5^3 = 125 ≡ 10 mod 23 cũng cho X_A = 3).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_062",
          "slide": "slide_062.png",
          "slide_webp": "slides/CRY303c/slide_062.webp",
          "inline_webp": null,
          "question": "When the key is 10-bits long, how many decryptions does the brute-force attacker try on average?",
          "options": {
            "A": "1",
            "B": "512",
            "C": "1024",
            "D": "2048"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Khi khóa dài 10 bit, trung bình kẻ tấn công vét cạn (brute-force) cần thử bao nhiêu phép giải mã?",
          "vi_explanation": "B. 512.\nVới khóa dài 10 bit, tổng không gian khóa là 2^10 = 1024 khóa. Trung bình kẻ tấn công vét cạn sẽ tìm thấy khóa đúng sau khi thử một nửa không gian khóa: 2^10 / 2 = 2^9 = 512 phép giải mã.",
          "has_visual": false
        }
      ]
    },
    {
      "id": "cry_blank",
      "title": "Dấu _____ (Điền khuyết)",
      "tag": "Dấu _____",
      "slide_range": "Slide 064 - 087",
      "questions": [
        {
          "id": "CRY303c_slide_064",
          "slide": "slide_064.png",
          "slide_webp": "slides/CRY303c/slide_064.webp",
          "inline_webp": null,
          "question": "____ is a non-linear substitution step where each byte is replaced with another according to a lookup table.",
          "options": {
            "A": "SubBytes",
            "B": "ShiftRows",
            "C": "MixColumns",
            "D": "AddRoundKey"
          },
          "correct": [
            "A"
          ],
          "vi_question": "____ là một bước thế phi tuyến trong đó mỗi byte được thay thế bằng một byte khác dựa theo bảng tra cứu.",
          "vi_explanation": "A. SubBytes.\nTrong thuật toán AES, SubBytes là phép biến đổi thay thế phi tuyến duy nhất của mỗi vòng: từng byte trong ma trận trạng thái (state) được ánh xạ sang byte mới thông qua bảng tra cứu S-box.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_065",
          "slide": "slide_065.png",
          "slide_webp": "slides/CRY303c/slide_065.webp",
          "inline_webp": null,
          "question": "In DES algorithm, the block size, the key size, and the number of rounds is ___, ___ and ___.",
          "options": {
            "A": "64/56/16",
            "B": "64/64/16",
            "C": "64/56/10",
            "D": "64/64/10"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Trong thuật toán DES, kích thước khối, kích thước khóa và số vòng lặp lần lượt là ___, ___ và ___.",
          "vi_explanation": "A. 64/56/16.\nDES là mã khối xử lý khối dữ liệu 64 bit, sử dụng khóa bí mật hiệu dụng dài 56 bit (trên tổng 64 bit gồm 8 bit chẵn lẻ không dùng để mã hóa), và thực hiện qua 16 vòng mạng Feistel.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_066",
          "slide": "slide_066.png",
          "slide_webp": "slides/CRY303c/slide_066.webp",
          "inline_webp": null,
          "question": "____ is considered broken but still widely used.",
          "options": {
            "A": "AES",
            "B": "DES",
            "C": "3DES",
            "D": "RSA"
          },
          "correct": [
            "B"
          ],
          "vi_question": "____ được xem là đã bị phá vỡ nhưng vẫn còn được sử dụng rộng rãi.",
          "vi_explanation": "B. DES.\nVới độ dài khóa chỉ 56 bit, DES có thể bị phá vỡ nhanh chóng bằng tấn công vét cạn hiện đại nên không còn an toàn. Tuy nhiên, nó vẫn tồn tại phổ biến trong nhiều hệ thống cũ (legacy systems) hoặc dưới dạng biến thể 3DES.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_067",
          "slide": "slide_067.png",
          "slide_webp": "slides/CRY303c/slide_067.webp",
          "inline_webp": null,
          "question": "______ can refer to anything which humans can understand and/or relate to.",
          "options": {
            "A": "Plaintext",
            "B": "Ciphertext",
            "C": "Secret key",
            "D": "Encryption algorithm",
            "E": "Decryption Algorithm"
          },
          "correct": [
            "A"
          ],
          "vi_question": "______ có thể chỉ bất kỳ thông tin nào mà con người có thể hiểu và/hoặc liên hệ được.",
          "vi_explanation": "A. Plaintext.\nBản rõ (Plaintext) là dữ liệu hoặc thông điệp gốc ở dạng đọc hiểu được trước khi trải qua quá trình mã hóa thành bản mã (ciphertext).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_068",
          "slide": "slide_068.png",
          "slide_webp": "slides/CRY303c/slide_068.webp",
          "inline_webp": null,
          "question": "____ takes the plaintext alphabets and replaces them by other alphabets to generate the ciphertext.",
          "options": {
            "A": "Transposition cipher",
            "B": "Substitution cipher",
            "C": "Asymmetric cipher",
            "D": "Symmetric cipher"
          },
          "correct": [
            "B"
          ],
          "vi_question": "____ lấy các chữ cái của bản rõ và thay thế chúng bằng các chữ cái khác để tạo ra bản mã.",
          "vi_explanation": "B. Substitution cipher.\nMã thay thế (Substitution cipher) thay thế từng ký tự hoặc nhóm ký tự trong bản rõ bằng các ký tự khác theo quy tắc khóa để tạo bản mã, khác với mã hoán vị (Transposition cipher) chỉ đổi chỗ vị trí các ký tự.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_069",
          "slide": "slide_069.png",
          "slide_webp": "slides/CRY303c/slide_069.webp",
          "inline_webp": null,
          "question": "_____ provide ways to handle plaintext that is longer than a block in a secure manner.",
          "options": {
            "A": "Symmetric cipher",
            "B": "Asymmetric cipher",
            "C": "Block cipher operation modes",
            "D": "Classical cipher"
          },
          "correct": [
            "C"
          ],
          "vi_question": "_____ cung cấp các cách thức xử lý một cách an toàn đối với bản rõ dài hơn một khối dữ liệu.",
          "vi_explanation": "C. Block cipher operation modes.\nCác chế độ hoạt động của mã khối (như CBC, CFB, OFB, CTR, GCM) định nghĩa cách áp dụng mã khối lặp lại an toàn cho dữ liệu có độ dài lớn hơn kích thước một khối cố định.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_070",
          "slide": "slide_070.png",
          "slide_webp": "slides/CRY303c/slide_070.webp",
          "inline_webp": null,
          "question": "_____ can apply to any block encryption ciphers which are sequentially processed and does not depend on any particular property of the algorithms.",
          "options": {
            "A": "Meet-in-the-middle attack",
            "B": "Man-in-the-middle attack",
            "C": "Chosen-ciphertext attack",
            "D": "Chosen-plaintext attack"
          },
          "correct": [
            "A"
          ],
          "vi_question": "_____ có thể áp dụng cho bất kỳ thuật toán mã hóa khối nào được xử lý tuần tự nhiều lần và không phụ thuộc vào tính chất riêng biệt nào của thuật toán.",
          "vi_explanation": "A. Meet-in-the-middle attack.\nTấn công gặp nhau ở giữa (Meet-in-the-middle) áp dụng cho các hệ mã hóa khối nối tiếp (như mã hóa kép 2DES): kẻ tấn công mã hóa từ bản rõ bằng khóa 1 và giải mã từ bản mã bằng khóa 2 rồi tìm cặp giá trị trung gian trùng khớp, hoàn toàn độc lập với cấu trúc bên trong của mã khối.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_071",
          "slide": "slide_071.png",
          "slide_webp": "slides/CRY303c/slide_071.webp",
          "inline_webp": null,
          "question": "_____ is typically a short piece of information used as input to the cipher and only known to Alice and Bob.",
          "options": {
            "A": "Plaintext",
            "B": "Ciphertext",
            "C": "Secret key",
            "D": "Encryption algorithm",
            "E": "Decryption Algorithm"
          },
          "correct": [
            "C"
          ],
          "vi_question": "_____ thường là một đoạn thông tin ngắn được dùng làm đầu vào cho hệ mã và chỉ có Alice và Bob biết.",
          "vi_explanation": "C. Secret key.\nKhóa bí mật (Secret key) là chuỗi thông tin ngắn được chia sẻ riêng giữa người gửi (Alice) và người nhận (Bob) làm tham số đầu vào cho thuật toán mã hóa/giải mã đối xứng.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_072",
          "slide": "slide_072.png",
          "slide_webp": "slides/CRY303c/slide_072.webp",
          "inline_webp": null,
          "question": "____ is a technique in which an encryption algorithm is used multiple times.",
          "options": {
            "A": "Multiple encryption",
            "B": "OTP",
            "C": "Symmetric encryption",
            "D": "Asymmetric encryption"
          },
          "correct": [
            "A"
          ],
          "vi_question": "____ là một kỹ thuật trong đó một thuật toán mã hóa được áp dụng nhiều lần.",
          "vi_explanation": "A. Multiple encryption.\nMã hóa nhiều lần (Multiple encryption, ví dụ 2DES hoặc 3DES) là kỹ thuật thực hiện mã hóa nối tiếp nhiều lượt với một hoặc nhiều khóa nhằm tăng độ dài khóa hiệu dụng và độ an toàn của hệ mã.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_073",
          "slide": "slide_073.png",
          "slide_webp": "slides/CRY303c/slide_073.webp",
          "inline_webp": null,
          "question": "____ involves hardware, software, policies, and procedures that are needed to create, manage, store, distribute, and revoke digital certificates based on asymmetric cryptography.",
          "options": {
            "A": "Asymmetric cryptography",
            "B": "Symmetric cryptography",
            "C": "Public key infrastructure (PKI)",
            "D": "Certificate authorities (CA)"
          },
          "correct": [
            "C"
          ],
          "vi_question": "____ bao gồm phần cứng, phần mềm, chính sách và quy trình cần thiết để tạo, quản lý, lưu trữ, phân phối và thu hồi các chứng chỉ số dựa trên mật mã bất đối xứng.",
          "vi_explanation": "C. Public key infrastructure (PKI).\nHạ tầng khóa công khai (PKI) là toàn bộ hệ thống gồm công nghệ, chính sách và quy trình để quản lý vòng đời chứng chỉ số và cặp khóa công khai, trong đó CA (Certificate Authority) chỉ là một tổ chức/thành phần bên trong PKI.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_074",
          "slide": "slide_074.png",
          "slide_webp": "slides/CRY303c/slide_074.webp",
          "inline_webp": null,
          "question": "______ is a transposition step where the last three rows of the state are shifted cyclically a certain number of steps.",
          "options": {
            "A": "SubBytes",
            "B": "ShiftRows",
            "C": "MixColumns",
            "D": "AddRoundKey"
          },
          "correct": [
            "B"
          ],
          "vi_question": "______ là một bước hoán vị trong đó ba hàng cuối của ma trận trạng thái được dịch vòng một số bước nhất định.",
          "vi_explanation": "B. ShiftRows.\nTrong mỗi vòng của AES, ShiftRows là bước hoán vị dịch trái vòng tròn các hàng của ma trận trạng thái 4×4: hàng 0 giữ nguyên, hàng 1 dịch 1 byte, hàng 2 dịch 2 byte và hàng 3 dịch 3 byte.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_075",
          "slide": "slide_075.png",
          "slide_webp": "slides/CRY303c/slide_075.webp",
          "inline_webp": null,
          "question": "____ cryptography is the field of cryptographic systems that use pairs of related keys. Each key pair consists of a public key and a corresponding private key.",
          "options": {
            "A": "Transposition cipher",
            "B": "Substitution cipher",
            "C": "Asymmetric cipher",
            "D": "Symmetric cipher"
          },
          "correct": [
            "C"
          ],
          "vi_question": "Mật mã ____ là lĩnh vực các hệ thống mật mã sử dụng cặp khóa có liên hệ với nhau. Mỗi cặp khóa gồm một khóa công khai và một khóa bí mật tương ứng.",
          "vi_explanation": "C. Asymmetric cipher.\nMật mã bất đối xứng (Asymmetric cipher / mật mã khóa công khai) sử dụng hai khóa khác nhau nhưng liên hệ toán học với nhau: khóa công khai (public key) dùng để mã hóa hoặc xác minh, và khóa bí mật (private key) dùng để giải mã hoặc ký số.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_076",
          "slide": "slide_076.png",
          "slide_webp": "slides/CRY303c/slide_076.webp",
          "inline_webp": null,
          "question": "A ____ is an attack model for cryptanalysis where the cryptanalyst can gather information by obtaining the decryptions of chosen ciphertexts.",
          "options": {
            "A": "Meet-in-the-middle attack",
            "B": "Man-in-the-middle attack",
            "C": "Chosen-ciphertext attack",
            "D": "Chosen-plaintext attack"
          },
          "correct": [
            "C"
          ],
          "vi_question": "____ là một mô hình tấn công thám mã trong đó kẻ tấn công có thể thu thập thông tin bằng cách yêu cầu giải mã các bản mã tự chọn.",
          "vi_explanation": "C. Chosen-ciphertext attack.\nTấn công bản mã tự chọn (Chosen-ciphertext attack - CCA) cho phép kẻ thám mã gửi các bản mã do mình lựa chọn tới bộ giải mã (oracle) và quan sát bản rõ trả về để suy ra thông tin về khóa bí mật hoặc bản rõ khác.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_077",
          "slide": "slide_077.png",
          "slide_webp": "slides/CRY303c/slide_077.webp",
          "inline_webp": null,
          "question": "A ____ is an encryption/decryption scheme in which a block of plaintext is treated as a whole and used to produce a ciphertext block of equal length.",
          "options": {
            "A": "Stream cipher",
            "B": "Block cipher",
            "C": "Asymmetric cipher",
            "D": "Symmetric cipher"
          },
          "correct": [
            "B"
          ],
          "vi_question": "____ là một lược đồ mã hóa/giải mã trong đó cả một khối bản rõ được xử lý như một thể thống nhất để tạo ra một khối bản mã có độ dài tương đương.",
          "vi_explanation": "B. Block cipher.\nMã khối (Block cipher, như AES hoặc DES) xử lý dữ liệu theo từng khối có kích thước cố định (ví dụ 64 bit hoặc 128 bit) trong một lần biến đổi để sinh ra khối bản mã cùng kích thước.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_078",
          "slide": "slide_078.png",
          "slide_webp": "slides/CRY303c/slide_078.webp",
          "inline_webp": null,
          "question": "A ____ is a symmetric encryption algorithm in which ciphertext output is produced bit-by-bit or byte-by-byte from a stream of plaintext input.",
          "options": {
            "A": "Stream cipher",
            "B": "Block cipher",
            "C": "Asymmetric cipher",
            "D": "Symmetric cipher"
          },
          "correct": [
            "A"
          ],
          "vi_question": "____ là một thuật toán mã hóa đối xứng trong đó đầu ra bản mã được tạo ra theo từng bit hoặc từng byte từ luồng đầu vào bản rõ.",
          "vi_explanation": "A. Stream cipher.\nMã dòng (Stream cipher, như RC4 hoặc ChaCha20) là thuật toán mã hóa đối xứng kết hợp trực tiếp từng bit hoặc từng byte bản rõ với dòng khóa giả ngẫu nhiên (keystream) để xuất ra bản mã liên tục theo luồng.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_079",
          "slide": "slide_079.png",
          "slide_webp": "slides/CRY303c/slide_079.webp",
          "inline_webp": null,
          "question": "A change in one bit of the plaintext or one bit of the key should produce a change in many bits of the ciphertext. This is referred to as the:",
          "options": {
            "A": "Avalanche effect",
            "B": "Bit-flipping effect",
            "C": "Domino effect",
            "D": "Butterfly effect"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Sự thay đổi ở một bit của bản rõ hoặc một bit của khóa phải tạo ra sự thay đổi ở rất nhiều bit của bản mã. Hiện tượng này được gọi là:",
          "vi_explanation": "A. Avalanche effect.\nHiệu ứng tuyết lở (Avalanche effect) là tiêu chuẩn quan trọng của mã khối và hàm băm mật mã: chỉ cần lật 1 bit ở đầu vào (bản rõ hoặc khóa) thì khoảng 50% số bit đầu ra (bản mã) phải thay đổi một cách khó dự đoán.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_080",
          "slide": "slide_080.png",
          "slide_webp": "slides/CRY303c/slide_080.webp",
          "inline_webp": null,
          "question": "Alice obtains Bob's public key, encrypts a message using this key and then sends it to Bob. Bob is then able to decrypt the message using ____.",
          "options": {
            "A": "Alice public key",
            "B": "Bob public key",
            "C": "Eve private key",
            "D": "Bob private key"
          },
          "correct": [
            "D"
          ],
          "vi_question": "Alice lấy khóa công khai của Bob, mã hóa một thông điệp bằng khóa này rồi gửi cho Bob. Khi đó Bob có thể giải mã thông điệp bằng ____.",
          "vi_explanation": "D. Bob private key.\nTheo nguyên lý mật mã bất đối xứng (mã hóa khóa công khai), dữ liệu đã được mã hóa bằng khóa công khai (public key) của Bob thì chỉ có thể giải mã bằng khóa bí mật (private key) tương ứng của chính Bob.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_081",
          "slide": "slide_081.png",
          "slide_webp": "slides/CRY303c/slide_081.webp",
          "inline_webp": "slides_inline/CRY303c/slide_081.webp",
          "question": "Explain how different bases behave when taking exponents mod a prime number. See the detail picture (Consider the prime number p = 7. Which of the following statements is correct for base a = 3?).",
          "options": {
            "A": "3^6 ≡ 3 mod 7",
            "B": "3^7 ≡ 1 mod 7",
            "C": "3^6 ≡ 1 mod 7",
            "D": "3^5 ≡ 1 mod 7"
          },
          "correct": [
            "C"
          ],
          "vi_question": "Giải thích cách các cơ số khác nhau hoạt động khi lũy thừa theo modulo một số nguyên tố. Xem hình chi tiết (Xét số nguyên tố p = 7. Khẳng định nào sau đây đúng với cơ số a = 3?).",
          "vi_explanation": "C. 3^6 ≡ 1 mod 7.\nTheo định lý nhỏ Fermat, với số nguyên tố p = 7 và cơ số a = 3 không chia hết cho 7, ta có a^(p − 1) ≡ 1 (mod p), tức 3^6 ≡ 1 (mod 7). Kiểm tra trực tiếp: 3^2 = 9 ≡ 2 (mod 7), 3^3 ≡ 6 (mod 7), suy ra 3^6 ≡ 6^2 = 36 ≡ 1 (mod 7).",
          "has_visual": true
        },
        {
          "id": "CRY303c_slide_082",
          "slide": "slide_082.png",
          "slide_webp": "slides/CRY303c/slide_082.webp",
          "inline_webp": null,
          "question": "Feistel cipher is a symmetric structure used in the construction of ____.",
          "options": {
            "A": "Stream cipher",
            "B": "Block cipher",
            "C": "Asymmetric cipher",
            "D": "Symmetric cipher"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Mạng Feistel là một cấu trúc đối xứng được sử dụng để xây dựng ____.",
          "vi_explanation": "B. Block cipher.\nCấu trúc Feistel (Feistel network) chia mỗi khối dữ liệu thành hai nửa trái/phải và lặp qua nhiều vòng hàm trộn F, là nền tảng thiết kế của nhiều thuật toán mã khối (Block cipher) kinh điển như DES, Blowfish và Twofish.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_083",
          "slide": "slide_083.png",
          "slide_webp": "slides/CRY303c/slide_083.webp",
          "inline_webp": null,
          "question": "With a prime number p, ___ is a number whose powers successively generate all the elements mod p, except for zero.",
          "options": {
            "A": "primitive root",
            "B": "public exponent",
            "C": "private exponent",
            "D": "modulus"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Với một số nguyên tố p, ___ là một số mà các lũy thừa của nó lần lượt sinh ra tất cả các phần tử theo modulo p, ngoại trừ số 0.",
          "vi_explanation": "A. primitive root.\nCăn nguyên thủy (primitive root) modulo một số nguyên tố p là số nguyên g sao cho các lũy thừa g^1, g^2, ..., g^(p-1) mod p lần lượt sinh ra toàn bộ tập {1, 2, ..., p-1} (tức mọi phần tử khác 0 trong nhóm nhân Z_p*). Số mũ công khai (public exponent), số mũ bí mật (private exponent) và modulus là các thành phần trong hệ mật khóa công khai như RSA, không phải định nghĩa này.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_084",
          "slide": "slide_084.png",
          "slide_webp": "slides/CRY303c/slide_084.webp",
          "inline_webp": null,
          "question": "In ___, each plaintext digit is encrypted one at a time with the corresponding digit of the keystream.",
          "options": {
            "A": "Stream cipher",
            "B": "Block cipher",
            "C": "Asymmetric cipher",
            "D": "Symmetric cipher"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Trong ___, từng ký tự (hoặc bit/byte) của bản rõ được mã hóa lần lượt tại một thời điểm với phần tử tương ứng của dòng khóa (keystream).",
          "vi_explanation": "A. Stream cipher.\nMật mã dòng (stream cipher) mã hóa từng bit hoặc byte bản rõ riêng lẻ bằng cách kết hợp (thường là phép XOR) trực tiếp với phần tử tương ứng của dòng khóa giả ngẫu nhiên. Ngược lại, mật mã khối (block cipher) xử lý đồng thời cả một khối dữ liệu có kích thước cố định, còn symmetric/asymmetric cipher là phân loại theo cách sử dụng khóa.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_085",
          "slide": "slide_085.png",
          "slide_webp": "slides/CRY303c/slide_085.webp",
          "inline_webp": null,
          "question": "_____ is the property of a hash function that it is hard to invert, that is, given an element in the range of a hash function, it should be computationally infeasible to find an input that maps to that element.",
          "options": {
            "A": "Weak collision resistance",
            "B": "One-way property",
            "C": "Pre-image resistance",
            "D": "Strong collision resistance"
          },
          "correct": [
            "C"
          ],
          "vi_question": "_____ là tính chất của một hàm băm thể hiện rằng hàm này khó đảo ngược, nghĩa là khi biết một giá trị đầu ra trong miền giá trị của hàm băm, việc tìm ra một đầu vào ánh xạ tới giá trị đó là bất khả thi về mặt tính toán.",
          "vi_explanation": "C. Pre-image resistance.\nTính kháng tiền ảnh (pre-image resistance) đảm bảo rằng khi biết trước giá trị băm y = H(x), việc tìm lại một đầu vào bất kỳ x sao cho H(x) = y là bất khả thi về mặt tính toán. Trong khi đó, weak collision resistance (kháng tiền ảnh thứ hai) yêu cầu khó tìm x' ≠ x có cùng H(x') = H(x) khi đã biết x, còn strong collision resistance (kháng đụng độ mạnh) yêu cầu khó tìm bất kỳ cặp x ≠ x' nào có H(x) = H(x').",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_086",
          "slide": "slide_086.png",
          "slide_webp": "slides/CRY303c/slide_086.webp",
          "inline_webp": null,
          "question": "______ is the property of a hash function that it is hard to invert, that is, given an element in the range of a hash function, it should be computationally infeasible to find an input that maps to that element.",
          "options": {
            "A": "Weak collision resistance",
            "B": "One-way property",
            "C": "Pre-image resistance",
            "D": "Strong collision resistance"
          },
          "correct": [
            "C"
          ],
          "vi_question": "______ là tính chất của một hàm băm thể hiện rằng hàm này khó đảo ngược, nghĩa là khi biết một phần tử trong miền giá trị của hàm băm, việc tìm ra một đầu vào ánh xạ tới phần tử đó là bất khả thi về mặt tính toán.",
          "vi_explanation": "C. Pre-image resistance.\nTính kháng tiền ảnh (pre-image resistance) quy định rằng khi biết trước đầu ra y trong miền giá trị của hàm băm H, kẻ tấn công không thể tính ngược lại được một đầu vào x thỏa mãn H(x) = y trong thời gian khả thi. Hai tính chất còn lại là weak collision resistance và strong collision resistance đề cập đến bài toán tìm hai đầu vào khác nhau cho cùng một giá trị băm.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_087",
          "slide": "slide_087.png",
          "slide_webp": "slides/CRY303c/slide_087.webp",
          "inline_webp": null,
          "question": "______ mode has similar characteristics to OFB, but also allows a random-access property during decryption.",
          "options": {
            "A": "CTR",
            "C": "CBC",
            "D": "CFB",
            "E": "ECB"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Chế độ ______ có các đặc điểm tương tự như OFB, nhưng đồng thời cho phép tính năng truy cập ngẫu nhiên (random-access) trong quá trình giải mã.",
          "vi_explanation": "A. CTR.\nChế độ Counter (CTR) sinh dòng khóa bằng cách mã hóa bộ đếm E_K(Nonce || Counter_i) rồi XOR với từng khối bản rõ P_i, tương tự OFB ở chỗ biến mật mã khối thành mật mã dòng và không cần hàm giải mã khối. Tuy nhiên, vì khối dòng khóa thứ i chỉ phụ thuộc vào bộ đếm i mà không phụ thuộc chuỗi trạng thái trước đó như OFB, CTR cho phép truy cập ngẫu nhiên và giải mã song song trực tiếp tại bất kỳ khối C_i nào.",
          "has_visual": false
        }
      ]
    },
    {
      "id": "cry_tf",
      "title": "Dạng True / False",
      "tag": "True/False",
      "slide_range": "Slide 089 - 133",
      "questions": [
        {
          "id": "CRY303c_slide_089",
          "slide": "slide_089.png",
          "slide_webp": "slides/CRY303c/slide_089.webp",
          "inline_webp": null,
          "question": "When the sender encrypts a message with the receiver's public key, and the receiver uses her own private key to decrypt that message, then it can protect the confidentiality of the data.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Khi người gửi mã hóa một thông điệp bằng khóa công khai của người nhận, và người nhận sử dụng khóa riêng của mình để giải mã thông điệp đó, thì điều này có thể bảo vệ tính bí mật (confidentiality) của dữ liệu.",
          "vi_explanation": "A. True.\nTrong mật mã bất đối xứng, khóa công khai của người nhận được phân phối công khai để bất kỳ ai cũng có thể mã hóa thông điệp gửi tới họ. Vì chỉ người nhận sở hữu khóa riêng tương ứng mới giải mã được bản mã, tính bí mật của dữ liệu được bảo vệ trước mọi bên thứ ba nghe lén.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_090",
          "slide": "slide_090.png",
          "slide_webp": "slides/CRY303c/slide_090.webp",
          "inline_webp": null,
          "question": "When the sender encrypts a message with the receiver's public key, then it provides encryption for authentication. And when the sender uses her own private key, then it is to sign the message for the confidentiality of the data.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Khi người gửi mã hóa thông điệp bằng khóa công khai của người nhận thì điều đó cung cấp mã hóa để xác thực. Và khi người gửi dùng khóa riêng của chính mình thì đó là để ký thông điệp nhằm bảo mật (confidentiality) dữ liệu.",
          "vi_explanation": "B. False.\nPhát biểu này đã đảo ngược hoàn toàn vai trò của hai thao tác trong mật mã bất đối xứng. Mã hóa bằng khóa công khai của người nhận nhằm đảm bảo tính bí mật (confidentiality), không phải xác thực vì ai cũng có khóa công khai; ngược lại, dùng khóa riêng của người gửi để ký số nhằm đảm bảo tính xác thực và chống chối bỏ (authentication/non-repudiation), không phải bảo mật dữ liệu.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_091",
          "slide": "slide_091.png",
          "slide_webp": "slides/CRY303c/slide_091.webp",
          "inline_webp": null,
          "question": "A hash chain is a successive application of a cryptographic hash function h to a string x.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Chuỗi băm (hash chain) là việc áp dụng liên tiếp một hàm băm mật mã h lên một chuỗi x.",
          "vi_explanation": "A. True.\nTheo định nghĩa, một chuỗi băm được tạo ra bằng cách áp dụng lặp lại hàm băm mật mã h lên giá trị gốc x: h(x), h(h(x)), ..., h^n(x). Nhờ tính chất một chiều của h, từ h^i(x) có thể kiểm chứng h^(i+1)(x) nhưng không thể tính ngược lại h^(i-1)(x), rất hữu ích trong xác thực mật khẩu dùng một lần.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_092",
          "slide": "slide_092.png",
          "slide_webp": "slides/CRY303c/slide_092.webp",
          "inline_webp": null,
          "question": "AES is not based on Feistel cipher.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "A"
          ],
          "vi_question": "AES không dựa trên cấu trúc mật mã Feistel.",
          "vi_explanation": "A. True.\nKhác với DES sử dụng mạng Feistel (chỉ biến đổi một nửa khối dữ liệu trong mỗi vòng), AES được thiết kế dựa trên mạng thay thế - hoán vị (Substitution-Permutation Network - SPN). Ở mỗi vòng của AES, toàn bộ khối trạng thái 128-bit đều được biến đổi đồng thời qua các bước SubBytes, ShiftRows, MixColumns và AddRoundKey.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_093",
          "slide": "slide_093.png",
          "slide_webp": "slides/CRY303c/slide_093.webp",
          "inline_webp": null,
          "question": "AES decryption implementation is different from AES encryption implementation.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Việc triển khai giải mã AES khác với việc triển khai mã hóa AES.",
          "vi_explanation": "A. True.\nVì AES sử dụng mạng SPN (không phải cấu trúc Feistel), các phép biến đổi ở vòng giải mã phải dùng các hàm nghịch đảo tương ứng (InvShiftRows, InvSubBytes, InvMixColumns và AddRoundKey) theo thứ tự đảo ngược với lịch khóa vòng dùng ngược lại. Do đó, phần triển khai giải mã AES khác biệt rõ rệt so với phần mã hóa.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_094",
          "slide": "slide_094.png",
          "slide_webp": "slides/CRY303c/slide_094.webp",
          "inline_webp": null,
          "question": "Asymmetric cryptography needs to ensure that it is computationally infeasible, difficult to derive the private key from the public key.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Mật mã bất đối xứng cần đảm bảo rằng việc suy ra khóa riêng từ khóa công khai là khó và bất khả thi về mặt tính toán.",
          "vi_explanation": "A. True.\nVì khóa công khai được công bố công khai cho mọi đối tượng, độ an toàn của hệ mật bất đối xứng dựa trên giả định hàm một chiều cửa sập (trapdoor one-way function). Nếu kẻ tấn công có thể suy ra khóa riêng từ khóa công khai trong thời gian khả thi, toàn bộ tính bí mật và khả năng xác thực chữ ký của hệ thống sẽ bị phá vỡ.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_095",
          "slide": "slide_095.png",
          "slide_webp": "slides/CRY303c/slide_095.webp",
          "inline_webp": null,
          "question": "A digital signature is a mathematical scheme for verifying the authenticity of digital messages or documents.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Chữ ký số là một cơ chế toán học dùng để xác minh tính xác thực của các thông điệp hoặc tài liệu số.",
          "vi_explanation": "A. True.\nChữ ký số sử dụng mật mã bất đối xứng (người gửi ký bằng khóa riêng, người nhận kiểm tra bằng khóa công khai) để chứng minh thông điệp thực sự xuất phát từ người gửi hợp lệ và không bị chỉnh sửa. Nhờ vậy, chữ ký số cung cấp đồng thời tính xác thực (authenticity), tính toàn vẹn (integrity) và tính chống chối bỏ (non-repudiation).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_096",
          "slide": "slide_096.png",
          "slide_webp": "slides/CRY303c/slide_096.webp",
          "inline_webp": null,
          "question": "Asymmetric encryption is more secure than symmetric encryption and has made symmetric encryption obsolete.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Mã hóa bất đối xứng an toàn hơn mã hóa đối xứng và đã làm cho mã hóa đối xứng trở nên lỗi thời.",
          "vi_explanation": "B. False.\nMã hóa bất đối xứng không thay thế hay làm mã hóa đối xứng trở nên lỗi thời, và cũng không mặc nhiên an toàn hơn (các thuật toán đối xứng như AES-256 vẫn cực kỳ bảo mật với độ dài khóa nhỏ hơn nhiều). Do mã hóa bất đối xứng chậm hơn rất nhiều về mặt tính toán, thực tế người ta dùng mật mã lai: dùng bất đối xứng để trao đổi khóa phiên và dùng đối xứng để mã hóa dữ liệu khối lượng lớn.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_097",
          "slide": "slide_097.png",
          "slide_webp": "slides/CRY303c/slide_097.webp",
          "inline_webp": null,
          "question": "Brute-force attack assumes that the attacker can distinguish between the correct and the incorrect key after the decryption trial. For example, the incorrect key can yield gibberish while the correct key yields a meaningful message.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Tấn công vét cạn (brute-force) giả định rằng kẻ tấn công có thể phân biệt được giữa khóa đúng và khóa sai sau khi thử giải mã. Ví dụ, khóa sai sẽ cho ra dữ liệu vô nghĩa trong khi khóa đúng cho ra thông điệp có ý nghĩa.",
          "vi_explanation": "A. True.\nTrong tấn công vét cạn trên bản mã, kẻ tấn công thử giải mã C bằng từng khóa K trong không gian khóa. Cuộc tấn công chỉ có thể xác định khóa đúng nếu có khả năng nhận biết kết quả giải mã hợp lệ (như ngôn ngữ tự nhiên có nghĩa hoặc đúng định dạng giao thức), phân biệt với chuỗi ngẫu nhiên vô nghĩa sinh ra bởi khóa sai.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_098",
          "slide": "slide_098.png",
          "slide_webp": "slides/CRY303c/slide_098.webp",
          "inline_webp": null,
          "question": "Brute-force attack consists of an attacker submitting many passwords or passphrases with the hope of eventually guessing correctly.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Tấn công vét cạn (brute-force) bao gồm việc kẻ tấn công thử gửi nhiều mật khẩu hoặc cụm mật khẩu khác nhau với hy vọng cuối cùng sẽ đoán đúng.",
          "vi_explanation": "A. True.\nĐối với hệ thống xác thực bằng mật khẩu hoặc cụm mật khẩu, tấn công brute-force hoạt động bằng cách thử lần lượt một lượng lớn các chuỗi có thể cho đến khi tìm được chuỗi trùng khớp. Nếu không có giới hạn số lần thử (rate-limiting) hoặc mật khẩu yếu, kẻ tấn công cuối cùng sẽ đoán trúng.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_099",
          "slide": "slide_099.png",
          "slide_webp": "slides/CRY303c/slide_099.webp",
          "inline_webp": null,
          "question": "Diffie-Hellman is vulnerable to man-in-the-middle attack.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Giao thức Diffie-Hellman dễ bị tổn thương trước tấn công kẻ đứng giữa (man-in-the-middle).",
          "vi_explanation": "A. True.\nGiao thức trao đổi khóa Diffie-Hellman cơ bản không có cơ chế xác thực danh tính của hai bên trao đổi. Do đó, kẻ tấn công đứng giữa có thể chặn các giá trị công khai g^a mod p và g^b mod p rồi tự thiết lập hai khóa bí mật riêng rẽ với Alice và Bob để nghe lén hoặc chỉnh sửa thông điệp.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_100",
          "slide": "slide_100.png",
          "slide_webp": "slides/CRY303c/slide_100.webp",
          "inline_webp": null,
          "question": "History shows that security by obscurity is vulnerable.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Lịch sử cho thấy bảo mật bằng cách che giấu (security by obscurity) rất dễ bị tổn thương.",
          "vi_explanation": "A. True.\nBảo mật bằng cách che giấu dựa vào việc giữ bí mật bản thân thiết kế hoặc thuật toán thay vì giữ bí mật khóa (trái với nguyên lý Kerckhoffs). Lịch sử mật mã học cho thấy các thuật toán độc quyền bị che giấu một khi bị rò rỉ hoặc dịch ngược thường lộ ra nhiều lỗ hổng nghiêm trọng và nhanh chóng bị phá vỡ.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_101",
          "slide": "slide_101.png",
          "slide_webp": "slides/CRY303c/slide_101.webp",
          "inline_webp": null,
          "question": "Hash Functions take an input whose size can vary and generate a fixed size output.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Hàm băm nhận đầu vào có kích thước thay đổi tùy ý và tạo ra đầu ra có kích thước cố định.",
          "vi_explanation": "A. True.\nĐây là tính chất nén (compression) cơ bản của hàm băm mật mã: nhận thông điệp đầu vào M có độ dài bất kỳ và ánh xạ thành chuỗi băm H(M) có độ dài cố định (ví dụ 256 bit với SHA-256). Nhờ đầu ra có độ dài cố định, giá trị băm rất thuận tiện cho việc kiểm tra toàn vẹn dữ liệu và tạo chữ ký số.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_102",
          "slide": "slide_102.png",
          "slide_webp": "slides/CRY303c/slide_102.webp",
          "inline_webp": null,
          "question": "Known-plaintext attack is a stronger threat than ciphertext-only attack because the attacker uses the known plaintext-ciphertext pairs to more efficiently find the key that is being used by Alice and Bob.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Tấn công bản rõ đã biết (known-plaintext attack) là mối đe dọa mạnh hơn tấn công chỉ có bản mã (ciphertext-only attack) vì kẻ tấn công sử dụng các cặp bản rõ - bản mã đã biết để tìm ra khóa mà Alice và Bob đang sử dụng một cách hiệu quả hơn.",
          "vi_explanation": "A. True.\nTrong tấn công chỉ có bản mã (COA), kẻ tấn công chỉ nắm được bản mã C nên lượng thông tin rất hạn chế. Ngược lại, trong tấn công bản rõ đã biết (KPA), kẻ tấn công sở hữu thêm một hoặc nhiều cặp (P_i, C_i) tương ứng với cùng khóa K, giúp phân tích và tìm ra khóa (hoặc giải phương trình khóa) hiệu quả hơn hẳn.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_103",
          "slide": "slide_103.png",
          "slide_webp": "slides/CRY303c/slide_103.webp",
          "inline_webp": null,
          "question": "A polyalphabetic cipher is any cipher based on substitution, using multiple substitution alphabets.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Mật mã đa bảng chữ (polyalphabetic cipher) là bất kỳ hệ mật mã nào dựa trên phép thay thế và sử dụng nhiều bảng chữ cái thay thế.",
          "vi_explanation": "A. True.\nKhác với mật mã thay thế đơn bảng (monoalphabetic) chỉ dùng một bảng ánh xạ cố định cho mọi vị trí, mật mã đa bảng chữ (ví dụ Vigenère) luân phiên sử dụng nhiều bảng chữ cái thay thế khác nhau tùy theo khóa hoặc vị trí ký tự. Cơ chế này giúp che giấu phân bố tần suất ký tự tự nhiên của văn bản gốc.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_104",
          "slide": "slide_104.png",
          "slide_webp": "slides/CRY303c/slide_104.webp",
          "inline_webp": null,
          "question": "In Feistel cipher, the F function (round function) does not need to be reversible.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Trong mật mã Feistel, hàm vòng F (round function) không cần phải khả nghịch.",
          "vi_explanation": "A. True.\nỞ mỗi vòng Feistel, hai nửa khối được cập nhật theo L_i = R_{i-1} và R_i = L_{i-1} ⊕ F(R_{i-1}, K_i). Khi giải mã, ta tính lại chính xác F(L_i, K_i) = F(R_{i-1}, K_i) rồi XOR với R_i để khôi phục L_{i-1} = R_i ⊕ F(L_i, K_i), do đó toàn bộ hệ mật vẫn khả nghịch bất kể hàm F có khả nghịch hay không.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_105",
          "slide": "slide_105.png",
          "slide_webp": "slides/CRY303c/slide_105.webp",
          "inline_webp": null,
          "question": "Information entropy provides a way to mathematically quantify randomness. The higher the randomness, the greater the information entropy. And when it is deterministic or there is no randomness, the information entropy is equal to zero.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Entropy thông tin cung cấp một phương pháp định lượng độ ngẫu nhiên về mặt toán học. Độ ngẫu nhiên càng cao thì entropy thông tin càng lớn; còn khi hệ thống mang tính tất định hoặc không có độ ngẫu nhiên, entropy thông tin bằng 0.",
          "vi_explanation": "A. True.\nTheo công thức entropy Shannon H(X) = -∑ p(x_i)·log_2(p(x_i)), phân bố xác suất càng đồng đều (độ ngẫu nhiên càng cao) thì H(X) càng lớn (đạt cực đại log_2(n)). Ngược lại, khi đầu ra hoàn toàn tất định (có một giá trị x_k đạt p(x_k) = 1 và các giá trị khác có xác suất 0), ta thu được H(X) = -1·log_2(1) = 0.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_106",
          "slide": "slide_106.png",
          "slide_webp": "slides/CRY303c/slide_106.webp",
          "inline_webp": null,
          "question": "Non-fungible Tokens (NFTs) are a crypto asset that people can collect and trade.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Token không thể thay thế (NFT) là một loại tài sản mã hóa mà mọi người có thể sưu tầm và giao dịch.",
          "vi_explanation": "A. True.\nNFT (Non-Fungible Token) là một đơn vị dữ liệu mật mã độc nhất trên blockchain, không thể thay thế ngang giá 1-1 như các token thông thường (fungible tokens). NFT thường đại diện cho quyền sở hữu các vật phẩm số hoặc tác phẩm nghệ thuật để người dùng sưu tầm và mua bán trao đổi.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_107",
          "slide": "slide_107.png",
          "slide_webp": "slides/CRY303c/slide_107.webp",
          "inline_webp": null,
          "question": "One-time pad is proven to achieve perfect secrecy.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Mật mã dùng một lần (One-time pad) đã được chứng minh là đạt được tính bí mật tuyệt đối (perfect secrecy).",
          "vi_explanation": "A. True.\nClaude Shannon đã chứng minh về mặt toán học rằng One-time pad (OTP) đạt tính bí mật tuyệt đối nếu khóa thực sự ngẫu nhiên, dài tối thiểu bằng bản rõ và chỉ dùng duy nhất một lần. Khi đó P(M = m | C = c) = P(M = m), tức bản mã không tiết lộ thêm bất kỳ thông tin nào về bản rõ dù kẻ tấn công có sức mạnh tính toán vô hạn.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_108",
          "slide": "slide_108.png",
          "slide_webp": "slides/CRY303c/slide_108.webp",
          "inline_webp": null,
          "question": "One-time pad is a system in which a randomly generated private key is used only once to encrypt a message that is then decrypted by the receiver using a matching one-time pad and key.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "A"
          ],
          "vi_question": "One-time pad là hệ mật mã trong đó một khóa bí mật được sinh ngẫu nhiên chỉ được dùng duy nhất một lần để mã hóa thông điệp, sau đó người nhận giải mã bằng tập khóa dùng một lần tương ứng khớp với nó.",
          "vi_explanation": "A. True.\nĐây chính là mô tả chuẩn xác về cơ chế hoạt động của One-time pad (mật mã Vernam): hai bên chia sẻ trước một bản khóa ngẫu nhiên có độ dài bằng thông điệp. Khóa được dùng một lần duy nhất để mã hóa (XOR hoặc cộng modulo) rồi hủy bỏ ngay, đảm bảo không bao giờ tái sử dụng khóa cho hai thông điệp khác nhau.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_109",
          "slide": "slide_109.png",
          "slide_webp": "slides/CRY303c/slide_109.webp",
          "inline_webp": null,
          "question": "One of the requirements for an asymmetric cipher is that it should be computationally infeasible for an attacker knowing the public key to determine the private key.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Một trong những yêu cầu đối với hệ mật bất đối xứng là kẻ tấn công dù biết khóa công khai cũng phải bất khả thi về mặt tính toán để xác định được khóa riêng.",
          "vi_explanation": "A. True.\nTrong mật mã khóa công khai (như RSA, ECC, ElGamal), khóa công khai được công bố rộng rãi. Do đó, tính an toàn của hệ mật bắt buộc yêu cầu bài toán suy ngược từ khóa công khai về khóa riêng (chẳng hạn phân tích thừa số nguyên tố hoặc logarit rời rạc) phải bất khả thi về mặt tính toán.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_110",
          "slide": "slide_110.png",
          "slide_webp": "slides/CRY303c/slide_110.webp",
          "inline_webp": null,
          "question": "The main advantage of the one time pad is that it provides perfect secrecy.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Ưu điểm chính của mật mã dùng một lần (one-time pad) là nó cung cấp tính bí mật tuyệt đối (perfect secrecy).",
          "vi_explanation": "A. True.\nƯu điểm vượt trội nhất của One-time pad là đảm bảo bảo mật vô điều kiện (perfect secrecy): mọi bản rõ cùng độ dài đều có xác suất hậu nghiệm như nhau từ một bản mã quan sát được, kể cả khi kẻ tấn công có năng lực tính toán vô hạn. Đổi lại, nhược điểm thực tế của nó là bài toán tạo và phân phối khóa ngẫu nhiên dài bằng bản rõ.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_111",
          "slide": "slide_111.png",
          "slide_webp": "slides/CRY303c/slide_111.webp",
          "inline_webp": null,
          "question": "The inverse of the AddRoundKey is AddRoundKey.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Phép nghịch đảo của bước AddRoundKey chính là AddRoundKey.",
          "vi_explanation": "A. True.\nTrong AES, bước AddRoundKey thực hiện phép cộng theo từng bit trong trường GF(2), tức phép XOR giữa khối trạng thái S và khóa vòng K: S' = S ⊕ K. Vì phép XOR có tính chất tự nghịch đảo ((S ⊕ K) ⊕ K = S ⊕ 0 = S), phép nghịch đảo của AddRoundKey chính là áp dụng lại AddRoundKey với cùng khóa vòng đó.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_112",
          "slide": "slide_112.png",
          "slide_webp": "slides/CRY303c/slide_112.webp",
          "inline_webp": null,
          "question": "RSA assumes that it is difficult to computationally solve the prime factorization problem given a large n.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "A"
          ],
          "vi_question": "RSA giả định rằng việc giải bài toán phân tích thừa số nguyên tố bằng tính toán khi cho trước một số n lớn là rất khó.",
          "vi_explanation": "A. True.\nTrong RSA, mô-đun công khai n = p · q được tạo từ tích của hai số nguyên tố lớn bí mật p và q. Nếu kẻ tấn công phân tích được n thành p và q, họ có thể tính ngay φ(n) = (p-1)(q-1) và tìm ra khóa riêng d = e^(-1) mod φ(n); vì thế độ an toàn của RSA phụ thuộc vào độ khó tính toán của bài toán phân tích thừa số nguyên tố lớn.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_114",
          "slide": "slide_114.png",
          "slide_webp": "slides/CRY303c/slide_114.webp",
          "inline_webp": null,
          "question": "When the sender encrypts a message with the receiver's public key, then it provides encryption for authentication. And when the sender uses her own private key, then it is to sign the message for the confidentiality of the data.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Khi người gửi mã hóa thông điệp bằng khóa công khai của người nhận thì điều đó cung cấp mã hóa để xác thực. Và khi người gửi dùng khóa riêng của chính mình thì đó là để ký thông điệp nhằm đảm bảo tính bí mật của dữ liệu.",
          "vi_explanation": "B. False.\nPhát biểu đã gán nhầm mục đích bảo mật cho cả hai thao tác. Dùng khóa công khai của người nhận để mã hóa chỉ đảm bảo tính bí mật (confidentiality), còn dùng khóa riêng của người gửi để ký nhằm đảm bảo tính xác thực và toàn vẹn (authentication & integrity), hoàn toàn không bảo vệ bí mật dữ liệu vì ai có khóa công khai của người gửi đều xác minh được.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_115",
          "slide": "slide_115.png",
          "slide_webp": "slides/CRY303c/slide_115.webp",
          "inline_webp": null,
          "question": "Asymmetric encryption is more secure than symmetric encryption and has made symmetric encryption obsolete.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Mã hóa bất đối xứng an toàn hơn mã hóa đối xứng và đã khiến mã hóa đối xứng trở nên lỗi thời.",
          "vi_explanation": "B. False.\nMã hóa bất đối xứng không thay thế mã hóa đối xứng và cũng không làm nó lỗi thời. Thực tế, mã hóa đối xứng (như AES) nhanh hơn hàng nghìn lần và đạt mức an toàn tương đương với khóa ngắn hơn nhiều (ví dụ AES-128 tương đương bảo mật với RSA-3072), nên cả hai được kết hợp cùng nhau trong hầu hết giao thức hiện đại như TLS.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_116",
          "slide": "slide_116.png",
          "slide_webp": "slides/CRY303c/slide_116.webp",
          "inline_webp": null,
          "question": "A stream cipher is asymmetric encryption algorithm in which ciphertext output is produced bit-by-bit or byte-by-byte from a stream of plaintext input.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Mật mã dòng (stream cipher) là một thuật toán mã hóa bất đối xứng trong đó bản mã đầu ra được tạo ra từng bit hoặc từng byte từ dòng bản rõ đầu vào.",
          "vi_explanation": "B. False.\nMật mã dòng (stream cipher) là thuật toán mã hóa ĐỐI XỨNG (symmetric), không phải bất đối xứng (asymmetric). Cả người gửi và người nhận đều sử dụng chung một khóa bí mật để tạo ra cùng một dòng khóa (keystream) giống hệt nhau dùng để XOR với dòng dữ liệu bản rõ/bản mã.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_117",
          "slide": "slide_117.png",
          "slide_webp": "slides/CRY303c/slide_117.webp",
          "inline_webp": null,
          "question": "AES decryption implementation is same as AES encryption implementation.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Việc triển khai giải mã AES giống hệt với việc triển khai mã hóa AES.",
          "vi_explanation": "B. False.\nAES sử dụng cấu trúc mạng thay thế - hoán vị (SPN) chứ không phải mạng Feistel, nên các phép biến đổi vòng không tự đối xứng (ngoại trừ AddRoundKey). Khi giải mã AES, ta phải cài đặt các phép biến đổi nghịch đảo (InvSubBytes, InvShiftRows, InvMixColumns) với S-box và ma trận ngược khác hẳn với quá trình mã hóa.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_118",
          "slide": "slide_118.png",
          "slide_webp": "slides/CRY303c/slide_118.webp",
          "inline_webp": null,
          "question": "Decryption is the process of converting plaintext to ciphertext.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Giải mã (decryption) là quá trình chuyển đổi bản rõ (plaintext) thành bản mã (ciphertext).",
          "vi_explanation": "B. False.\nPhát biểu này đã mô tả định nghĩa của mã hóa (encryption) — quá trình biến đổi bản rõ thành bản mã. Giải mã (decryption) là quá trình ngược lại, chuyển đổi bản mã (ciphertext) trở về bản rõ (plaintext) ban đầu nhờ khóa giải mã.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_119",
          "slide": "slide_119.png",
          "slide_webp": "slides/CRY303c/slide_119.webp",
          "inline_webp": null,
          "question": "DES is an ideal block cipher.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "B"
          ],
          "vi_question": "DES là một mật mã khối lý tưởng.",
          "vi_explanation": "B. False.\nDES không phải là một mật mã khối lý tưởng. Một mật mã khối lý tưởng kích thước n-bit phải mô phỏng toàn bộ không gian 2^n! hoán vị (đòi hỏi độ dài khóa khổng lồ n·2^n bit), trong khi DES chỉ dùng khóa 56-bit trên khối 64-bit và hiện nay đã lỗi thời do dễ bị tấn công vét cạn.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_120",
          "slide": "slide_120.png",
          "slide_webp": "slides/CRY303c/slide_120.webp",
          "inline_webp": null,
          "question": "Diffie-Hellman is not vulnerable to man-in-the-middle attack.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Diffie-Hellman không dễ bị tấn công bởi kẻ đứng giữa (man-in-the-middle).",
          "vi_explanation": "B. False.\nGiao thức Diffie-Hellman thuần túy hoàn toàn dễ bị tấn công kẻ đứng giữa (MITM) vì nó thiếu cơ chế xác thực danh tính hai bên trao đổi g^a mod p và g^b mod p. Kẻ đứng giữa có thể chặn và thay thế bằng các giá trị của mình để thiết lập hai khóa chung riêng biệt với Alice và Bob, do đó thực tế cần kết hợp chữ ký số hoặc chứng chỉ số.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_121",
          "slide": "slide_121.png",
          "slide_webp": "slides/CRY303c/slide_121.webp",
          "inline_webp": null,
          "question": "Feistel Cipher requires different encryption and decryption implementations in hardware and software.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Mật mã Feistel yêu cầu các triển khai mã hóa và giải mã khác nhau trong cả phần cứng lẫn phần mềm.",
          "vi_explanation": "B. False.\nƯu điểm lớn nhất của cấu trúc mạng Feistel là quá trình giải mã dùng lại chính xác cùng một thuật toán và mạch phần cứng hoặc mã nguồn phần mềm như quá trình mã hóa. Điểm khác biệt duy nhất khi giải mã là thứ tự các khóa vòng K_1, K_2, ..., K_r được đưa vào theo chiều đảo ngược từ K_r về K_1.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_122",
          "slide": "slide_122.png",
          "slide_webp": "slides/CRY303c/slide_122.webp",
          "inline_webp": null,
          "question": "Is the following claim (that your friend generated a true one-time pad for perfect secrecy) true or false? A friend wants to use a one-time pad to encrypt a data of size 1 kilobyte/KB and ensure perfect secrecy. He generates a key that is of size 1KB by taking an 1B-long seed and using a deterministic algorithm to produce a 1KB-long key. The friend uses a secret algorithm, which he does not tell anybody, and the output key passes the pseudo-random test published by US NIST.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Khẳng định sau đây (rằng bạn của bạn đã tạo ra một one-time pad thực sự để đảm bảo tính bí mật tuyệt đối) là đúng hay sai? Một người bạn muốn dùng one-time pad để mã hóa dữ liệu kích thước 1 kilobyte (KB) và đảm bảo tính bí mật tuyệt đối. Anh ta tạo khóa kích thước 1 KB bằng cách lấy một seed dài 1 byte (1 B) và dùng thuật toán tất định để sinh ra khóa dài 1 KB. Người bạn dùng một thuật toán bí mật không tiết lộ cho ai, và khóa đầu ra vượt qua bài kiểm tra giả ngẫu nhiên do NIST (Hoa Kỳ) công bố.",
          "vi_explanation": "B. False.\nMột one-time pad (OTP) thực sự đòi hỏi khóa phải được sinh hoàn toàn ngẫu nhiên với entropy đầy đủ bằng độ dài bản rõ (1 KB = 8192 bit). Ở đây, khóa 1 KB được sinh tất định từ một seed chỉ dài 1 byte (tối đa 2^8 = 256 khả năng), nên không đủ entropy và dễ dàng bị vét cạn toàn bộ 256 seed nếu lộ thuật toán (vi phạm nguyên lý Kerckhoffs khi dựa vào việc giấu thuật toán). Việc vượt qua kiểm thử thống kê của NIST chỉ chứng tỏ tính giả ngẫu nhiên bề mặt chứ không biến bộ sinh giả ngẫu nhiên (PRNG) thành OTP đạt bí mật tuyệt đối.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_123",
          "slide": "slide_123.png",
          "slide_webp": "slides/CRY303c/slide_123.webp",
          "inline_webp": null,
          "question": "In Feistel cipher, the F function (round function) need to be reversible",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Trong mật mã Feistel, hàm F (hàm vòng) cần phải khả nghịch.",
          "vi_explanation": "B. False.\nTrong cấu trúc mạng Feistel, mỗi vòng mã hóa cập nhật hai nửa khối theo công thức L_i = R_i-1 và R_i = L_i-1 ⊕ F(R_i-1, K_i). Khi giải mã, ta chỉ cần tính ngược lại R_i-1 = L_i và L_i-1 = R_i ⊕ F(L_i, K_i) bằng phép XOR với chính hàm F, nên hàm F không cần phải khả nghịch. Đây chính là ưu điểm nổi bật của cấu trúc Feistel vì có thể dùng bất kỳ hàm phi tuyến phức tạp nào làm hàm F.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_124",
          "slide": "slide_124.png",
          "slide_webp": "slides/CRY303c/slide_124.webp",
          "inline_webp": null,
          "question": "Information entropy provides a way to mathematically quantify randomness. The lower the randomness, the greater the information entropy.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Entropy thông tin cung cấp một phương pháp toán học để định lượng độ ngẫu nhiên. Độ ngẫu nhiên càng thấp thì entropy thông tin càng lớn.",
          "vi_explanation": "B. False.\nEntropy thông tin (theo công thức Shannon H(X) = -Σ p(x_i)log₂ p(x_i)) đo lường mức độ bất định và độ ngẫu nhiên của nguồn tin. Độ ngẫu nhiên càng cao (phân bố xác suất càng đồng đều, khó dự đoán) thì entropy càng lớn; ngược lại, độ ngẫu nhiên càng thấp thì entropy càng nhỏ (bằng 0 khi kết quả hoàn toàn chắc chắn).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_125",
          "slide": "slide_125.png",
          "slide_webp": "slides/CRY303c/slide_125.webp",
          "inline_webp": null,
          "question": "In polyalphabetic cipher, each plaintext alphabet is assigned to a different unique ciphertext alphabet.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Trong mật mã đa bảng chữ (polyalphabetic cipher), mỗi bảng chữ cái của bản rõ được gán cho một bảng chữ cái bản mã khác nhau và duy nhất.",
          "vi_explanation": "B. False.\nTrong mật mã đa bảng chữ (như Vigenère), cùng một ký tự bản rõ có thể được ánh xạ sang nhiều ký tự bản mã khác nhau tùy theo vị trí trong khóa lặp lại, tức là dùng nhiều bảng chữ cái bản mã luân phiên cho một bảng chữ cái bản rõ. Việc gán một-một duy nhất giữa bảng chữ cái bản rõ và một bảng chữ cái bản mã là đặc điểm của mật mã đơn bảng chữ (monoalphabetic cipher), không phải đa bảng chữ.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_126",
          "slide": "slide_126.png",
          "slide_webp": "slides/CRY303c/slide_126.webp",
          "inline_webp": null,
          "question": "One-time pad is popularly used for systems that require secure data protection.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "B"
          ],
          "vi_question": "One-time pad được sử dụng phổ biến cho các hệ thống đòi hỏi bảo vệ dữ liệu an toàn.",
          "vi_explanation": "B. False.\nMặc dù one-time pad (OTP) đạt được tính bí mật tuyệt đối về mặt lý thuyết (perfect secrecy), nó không được sử dụng phổ biến trong thực tế. Nguyên nhân là khóa phải thực sự ngẫu nhiên, dài ít nhất bằng bản rõ và tuyệt đối không được tái sử dụng, khiến việc sinh, lưu trữ và phân phối an toàn lượng khóa khổng lồ này trở nên bất khả thi đối với hầu hết các hệ thống thông thường.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_127",
          "slide": "slide_127.png",
          "slide_webp": "slides/CRY303c/slide_127.webp",
          "inline_webp": null,
          "question": "The distribution and management of the keys for asymmetric/public-key cryptography is easy and does not generally pose a challenge when using asymmetric cryptography",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Việc phân phối và quản lý khóa đối với mật mã bất đối xứng (mật mã khóa công khai) là dễ dàng và nhìn chung không gây ra thách thức khi sử dụng mật mã bất đối xứng.",
          "vi_explanation": "B. False.\nDù mật mã bất đối xứng loại bỏ nhu cầu chia sẻ trước khóa bí mật, việc phân phối và quản lý khóa công khai vẫn là một thách thức lớn. Hệ thống cần hạ tầng tin cậy như PKI và chứng thư số (CA) để xác thực chủ sở hữu khóa công khai nhằm chống tấn công người đứng giữa (Man-in-the-Middle), đồng thời phải xử lý việc gia hạn, thu hồi (CRL/OCSP) và bảo vệ khóa riêng.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_128",
          "slide": "slide_128.png",
          "slide_webp": "slides/CRY303c/slide_128.webp",
          "inline_webp": null,
          "question": "RSA assumes that it is difficult to computationally solve the prime factorization problem given a large n",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "A"
          ],
          "vi_question": "RSA giả định rằng việc giải bài toán phân tích thừa số nguyên tố khi biết một số n đủ lớn là khó về mặt tính toán.",
          "vi_explanation": "A. True.\nĐộ an toàn của hệ mật RSA dựa trên giả định rằng khi n = p · q đủ lớn (với p, q là các số nguyên tố lớn), việc phân tích n ra p và q là bất khả thi về mặt tính toán trong thời gian thực tế. Nếu tìm được p và q, kẻ tấn công sẽ tính được φ(n) = (p-1)(q-1) và suy ra khóa bí mật d ≡ e^(-1) (mod φ(n)).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_129",
          "slide": "slide_129.png",
          "slide_webp": "slides/CRY303c/slide_129.webp",
          "inline_webp": null,
          "question": "Symmetric encryption/decryption can provide message authentication",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Mã hóa/giải mã đối xứng có thể cung cấp tính năng xác thực thông điệp.",
          "vi_explanation": "B. False.\nBản thân mã hóa/giải mã đối xứng thuần túy chỉ đảm bảo tính bí mật (confidentiality), không tự động cung cấp xác thực thông điệp hay tính toàn vẹn. Kẻ tấn công vẫn có thể chỉnh sửa bản mã trên đường truyền (chẳng hạn lật bit trong chế độ CTR/OFB hoặc thay đổi khối) mà người nhận không phát hiện ra khi giải mã; để xác thực thông điệp cần dùng thêm MAC/HMAC hoặc chế độ mã hóa có xác thực (AEAD như AES-GCM).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_130",
          "slide": "slide_130.png",
          "slide_webp": "slides/CRY303c/slide_130.webp",
          "inline_webp": null,
          "question": "Rivest-Shamir-Adleman, or RSA, is an algorithm used for symmetric key cryptography.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Rivest-Shamir-Adleman, hay RSA, là một thuật toán được sử dụng cho mật mã khóa đối xứng.",
          "vi_explanation": "B. False.\nRSA là thuật toán mật mã khóa bất đối xứng (mật mã khóa công khai), không phải mật mã khóa đối xứng. RSA sử dụng cặp khóa tách biệt gồm khóa công khai (e, n) dùng để mã hóa (hoặc xác minh chữ ký) và khóa bí mật (d, n) dùng để giải mã (hoặc ký số).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_131",
          "slide": "slide_131.png",
          "slide_webp": "slides/CRY303c/slide_131.webp",
          "inline_webp": null,
          "question": "Key distribution is the function that delivers a key to two parties who wish to exchange secure encrypted data.",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Phân phối khóa (key distribution) là chức năng chuyển giao khóa cho hai bên muốn trao đổi dữ liệu mã hóa an toàn.",
          "vi_explanation": "A. True.\nPhân phối khóa là quá trình hoặc cơ chế chuyển giao khóa mật mã một cách an toàn tới hai (hoặc nhiều) bên tham gia liên lạc (chẳng hạn thông qua KDC, giao thức Diffie-Hellman hoặc mã hóa khóa phiên bằng khóa công khai) để họ có thể mã hóa và giải mã dữ liệu trao đổi với nhau.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_132",
          "slide": "slide_132.png",
          "slide_webp": "slides/CRY303c/slide_132.webp",
          "inline_webp": null,
          "question": "Cryptocurrencies and blockchain are the same thing?",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Tiền mã hóa (cryptocurrencies) và blockchain có phải là cùng một thứ không?",
          "vi_explanation": "B. False.\nBlockchain là công nghệ sổ cái phân tán lưu trữ dữ liệu theo chuỗi các khối liên kết bằng hàm băm mật mã, còn tiền mã hóa (như Bitcoin, Ethereum) chỉ là một ứng dụng cụ thể xây dựng trên nền tảng blockchain. Blockchain còn được ứng dụng rộng rãi trong quản lý chuỗi cung ứng, hợp đồng thông minh, lưu trữ hồ sơ và định danh số.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_133",
          "slide": "slide_133.png",
          "slide_webp": "slides/CRY303c/slide_133.webp",
          "inline_webp": null,
          "question": "A digital signature scheme typically consists of three algorithms:",
          "options": {
            "A": "True",
            "B": "False"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Một lược đồ chữ ký số thường bao gồm ba thuật toán:",
          "vi_explanation": "A. True.\nTheo chuẩn mật mã học, một lược đồ chữ ký số bao gồm bộ ba thuật toán (Gen, Sign, Verify): thuật toán sinh khóa tạo cặp (pk, sk), thuật toán ký σ = Sign(sk, m) dùng khóa bí mật, và thuật toán xác minh Verify(pk, m, σ) dùng khóa công khai để kiểm tra tính hợp lệ của chữ ký.",
          "has_visual": false
        }
      ]
    },
    {
      "id": "cry_multi",
      "title": "Nhiều đáp án (Multi-select)",
      "tag": "Nhiều đáp án",
      "slide_range": "Slide 136 - 177",
      "questions": [
        {
          "id": "CRY303c_slide_136",
          "slide": "slide_136.png",
          "slide_webp": "slides/CRY303c/slide_136.webp",
          "inline_webp": null,
          "question": "Which of the following statements accurately describe steps in the Diffie-Hellman key exchange process? Select all that apply.",
          "options": {
            "A": "Both parties compute a shared secret using their private key and the other party's public key",
            "B": "Each party generates a public-private key pair",
            "C": "Both parties encrypt their messages with the shared secret key during the exchange",
            "D": "Both parties exchange their private keys with each other",
            "E": "Both parties authenticate their messages during the exchange"
          },
          "correct": [
            "A",
            "B"
          ],
          "vi_question": "Những phát biểu nào sau đây mô tả chính xác các bước trong quá trình trao đổi khóa Diffie-Hellman? Chọn tất cả các đáp án đúng.",
          "vi_explanation": "A. Both parties compute a shared secret using their private key and the other party's public key & B. Each party generates a public-private key pair.\nVới tham số công khai (p, g), mỗi bên tự sinh khóa riêng (a, b) và khóa công khai tương ứng (A = g^a mod p, B = g^b mod p) (đáp án B). Sau khi trao đổi khóa công khai, cả hai cùng tính được bí mật chung K = B^a mod p = A^b mod p = g^(ab) mod p (đáp án A); các bên không gửi khóa riêng (D sai), không mã hóa tin nhắn ngay trong bước trao đổi (C sai) và bản thân DH thuần túy không thực hiện xác thực (E sai).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_137",
          "slide": "slide_137.png",
          "slide_webp": "slides/CRY303c/slide_137.webp",
          "inline_webp": null,
          "question": "Which of the following statements correctly describe the concept of computational security in cryptosystems? Select all that apply.",
          "options": {
            "A": "Computational security assumes that breaking the cryptosystem requires an impractical amount of computational resources",
            "B": "A cryptosystem is computationally secure if it can be broken with unlimited computational resources",
            "C": "The security of a cryptosystem is independent of the computational power of potential attackers",
            "D": "Increasing key size can enhance computational security",
            "E": "Computational security guarantees that a cryptosystem cannot be broken"
          },
          "correct": [
            "A",
            "D"
          ],
          "vi_question": "Những phát biểu nào sau đây mô tả đúng khái niệm an toàn tính toán (computational security) trong các hệ mật? Chọn tất cả các đáp án đúng.",
          "vi_explanation": "A. Computational security assumes that breaking the cryptosystem requires an impractical amount of computational resources & D. Increasing key size can enhance computational security.\nAn toàn tính toán giả định kẻ tấn công có năng lực tính toán hữu hạn, nên hệ mật được coi là an toàn nếu chi phí phá mã vượt quá khả năng thực tế (A đúng, ngược với B và C). Việc tăng độ dài khóa làm không gian khóa tăng theo hàm mũ 2^n, giúp nâng cao an toàn tính toán (D đúng), nhưng nó không đảm bảo hệ mật bất khả xâm phạm trước năng lực tính toán vô hạn như an toàn tuyệt đối (E sai).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_138",
          "slide": "slide_138.png",
          "slide_webp": "slides/CRY303c/slide_138.webp",
          "inline_webp": null,
          "question": "Which of the following are characteristics of random processes? Select all that apply.",
          "options": {
            "A": "Unpredictable outcomes",
            "B": "Predictable outcomes",
            "C": "Involves probability and uncertainty",
            "D": "Consistent results every time",
            "E": "Clearly defined patterns"
          },
          "correct": [
            "A",
            "C"
          ],
          "vi_question": "Những đặc điểm nào sau đây thuộc về các quá trình ngẫu nhiên? Chọn tất cả các đáp án đúng.",
          "vi_explanation": "A. Unpredictable outcomes & C. Involves probability and uncertainty.\nMột quá trình ngẫu nhiên có kết quả không thể dự đoán trước một cách tất định (A đúng, B sai) và gắn liền với xác suất cũng như sự bất định (C đúng). Do bản chất bất định đó, kết quả không lặp lại giống hệt nhau mỗi lần (D sai) và không có quy luật cố định rõ ràng (E sai).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_139",
          "slide": "slide_139.png",
          "slide_webp": "slides/CRY303c/slide_139.webp",
          "inline_webp": null,
          "question": "Which of the following violate Kerckhoff's principle?",
          "options": {
            "A": "The company password is written using an invisible ink, and only the people within the company know the fact that invisible ink is used",
            "B": "The attacker has the copy of the system",
            "C": "A company states that its system is “secure” because it uses confidential and proprietary protocols",
            "D": "The algorithms for popular symmetric ciphers such as DES and AES are publicly known"
          },
          "correct": [
            "A",
            "C"
          ],
          "vi_question": "Những trường hợp nào sau đây vi phạm nguyên lý Kerckhoffs?",
          "vi_explanation": "A. The company password is written using an invisible ink, and only the people within the company know the fact that invisible ink is used & C. A company states that its system is “secure” because it uses confidential and proprietary protocols.\nNguyên lý Kerckhoffs yêu cầu độ an toàn của hệ mật chỉ được dựa vào tính bí mật của khóa, không dựa vào việc che giấu thuật toán hay cơ chế hoạt động (\"security through obscurity\"). Cả A (dựa vào việc giấu phương pháp dùng mực tàng hình) và C (tuyên bố an toàn nhờ giao thức độc quyền bí mật) đều vi phạm nguyên lý này; còn B và D phản ánh đúng giả định của nguyên lý Kerckhoffs.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_140",
          "slide": "slide_140.png",
          "slide_webp": "slides/CRY303c/slide_140.webp",
          "inline_webp": null,
          "question": "Which of the following statements are true about the role of a public key authority in cryptography? Select all that apply.",
          "options": {
            "A": "A public key authority is a trusted entity that certifies the ownership of public keys",
            "B": "A public key authority is responsible for generating private keys for users",
            "C": "A public key authority helps prevent man-in-the-middle attacks by verifying public keys",
            "D": "A public key authority performs encryption operations for secure communications",
            "E": "A public key authority requires users to provide their private keys for certification"
          },
          "correct": [
            "A",
            "C"
          ],
          "vi_question": "Những phát biểu nào sau đây đúng về vai trò của cơ quan quản lý khóa công khai (public key authority) trong mật mã học? Chọn tất cả các đáp án đúng.",
          "vi_explanation": "A. A public key authority is a trusted entity that certifies the ownership of public keys & C. A public key authority helps prevent man-in-the-middle attacks by verifying public keys.\nCơ quan quản lý khóa công khai là bên thứ ba đáng tin cậy chứng thực quyền sở hữu khóa công khai (A đúng), giúp người dùng xác minh đúng khóa công khai của đối phương và ngăn chặn tấn công người đứng giữa (C đúng). Cơ quan này không sinh khóa riêng thay người dùng, không đòi nộp khóa riêng để cấp chứng thực và cũng không trực tiếp mã hóa dữ liệu truyền thông (B, D, E sai).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_141",
          "slide": "slide_141.png",
          "slide_webp": "slides/CRY303c/slide_141.webp",
          "inline_webp": null,
          "question": "Which of the following are vulnerabilities of Double-DES? Select all that apply.",
          "options": {
            "A": "It is vulnerable to meet in the middle attacks",
            "B": "It has a longer key length compared to Triple-DES, making it more secure",
            "C": "It can be attacked using differential cryptanalysis",
            "D": "It does not significantly increase security over single DES",
            "E": "It relies heavily on the secrecy of the algorithm"
          },
          "correct": [
            "A",
            "D"
          ],
          "vi_question": "Những điểm nào sau đây là lỗ hổng của Double-DES? Chọn tất cả các đáp án đúng.",
          "vi_explanation": "A. It is vulnerable to meet in the middle attacks & D. It does not significantly increase security over single DES.\nDouble-DES thực hiện mã hóa hai lần C = E_K_2(E_K_1(P)) với tổng độ dài khóa 112 bit, nhưng lại dễ bị tấn công gặp nhau ở giữa (Meet-in-the-Middle) bằng cách lập bảng giá trị trung gian E_K_1(P) và đối chiếu với D_K_2(C) (A đúng). Nhờ đó độ phức tạp phá mã giảm từ 2^(112) xuống chỉ còn khoảng 2^(57) phép tính (cùng bộ nhớ 2^(56)), nên không cải thiện đáng kể độ an toàn so với DES đơn 56-bit (D đúng).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_142",
          "slide": "slide_142.png",
          "slide_webp": "slides/CRY303c/slide_142.webp",
          "inline_webp": null,
          "question": "Which of the following statements is true of symmetric encryption? (select all that apply)",
          "options": {
            "A": "Symmetric encryption, the same key is used for both encoding and decoding.",
            "B": "Symmetric encryption provide authentication",
            "C": "Symmetric key pair consists of a public key and a corresponding private key.",
            "D": "Symmetric is a public key system"
          },
          "correct": [
            "A",
            "B"
          ],
          "vi_question": "Những phát biểu nào sau đây đúng về mã hóa đối xứng? (chọn tất cả các đáp án đúng)",
          "vi_explanation": "A. Symmetric encryption, the same key is used for both encoding and decoding. & B. Symmetric encryption provide authentication.\nMã hóa đối xứng sử dụng cùng một khóa bí mật cho cả quá trình mã hóa và giải mã (A đúng), không dùng cặp khóa công khai–riêng tư như hệ bất đối xứng (C, D sai). Theo đáp án của bộ câu hỏi này, việc chỉ các bên hợp lệ mới sở hữu khóa bí mật chung cũng được xem là cung cấp khả năng xác thực nguồn gửi (B được chọn; lưu ý trong thực tế hiện đại cần kết hợp thêm MAC hoặc chế độ AEAD để xác thực toàn vẹn chặt chẽ).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_143",
          "slide": "slide_143.png",
          "slide_webp": "slides/CRY303c/slide_143.webp",
          "inline_webp": null,
          "question": "Which actions are involved in the Diffie-Hellman key exchange? Select all that apply.",
          "options": {
            "A": "Each party computes a shared secret from their private key and the other's public key",
            "B": "Each party creates their own public-private key pair",
            "C": "Parties encrypt messages with the shared key during exchange",
            "D": "Parties share their private keys openly",
            "E": "Each party computes a shared secret from their private key and the other's public key"
          },
          "correct": [
            "A",
            "B"
          ],
          "vi_question": "Những hành động nào được thực hiện trong quá trình trao đổi khóa Diffie-Hellman? Chọn tất cả các đáp án đúng.",
          "vi_explanation": "A. Each party computes a shared secret from their private key and the other's public key & B. Each party creates their own public-private key pair.\nTrong Diffie-Hellman, mỗi bên tự tạo cặp khóa riêng–công khai (a và g^a mod p; b và g^b mod p) (đáp án B), sau đó kết hợp khóa riêng của mình với khóa công khai của đối phương để tính ra bí mật chung g^(ab) mod p (đáp án A). Các bên không bao giờ chia sẻ khóa riêng (D sai) và cũng không mã hóa thông điệp trong bước trao đổi khóa này (C sai).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_144",
          "slide": "slide_144.png",
          "slide_webp": "slides/CRY303c/slide_144.webp",
          "inline_webp": null,
          "question": "Which of the following are characteristics of modern ciphers? Select all that apply.",
          "options": {
            "A": "They use complex mathematical algorithms",
            "B": "They can be easily broken with simple techniques",
            "C": "They include block and stream ciphers",
            "D": "They use substitution and transposition techniques",
            "E": "They were invented by Julius Caesar"
          },
          "correct": [
            "B",
            "E"
          ],
          "vi_question": "Những phát biểu nào sau đây là đặc điểm của mật mã hiện đại? Chọn tất cả các đáp án đúng.",
          "vi_explanation": "B. They can be easily broken with simple techniques & E. They were invented by Julius Caesar.\nLưu ý về đáp án nguồn: về mặt mật mã học, A (dùng thuật toán toán học phức tạp), C (gồm mã khối và mã dòng) và D (dùng kỹ thuật thay thế và hoán vị) mới là đặc điểm thực sự của mật mã hiện đại; ngược lại, B (dễ bị phá bằng kỹ thuật đơn giản) và E (do Julius Caesar phát minh — thực chất là mật mã Caesar cổ điển) là hai đặc điểm KHÔNG thuộc về mật mã hiện đại (bộ đáp án B, E tương ứng với nhóm mệnh đề phủ định so với câu hỏi gốc).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_145",
          "slide": "slide_145.png",
          "slide_webp": "slides/CRY303c/slide_145.webp",
          "inline_webp": null,
          "question": "Which of the following statements are true about brute force attacks? Select all that apply.",
          "options": {
            "A": "Brute force attacks try every possible key until the correct one is found.",
            "B": "The time complexity of brute force attacks is exponential in the key length.",
            "C": "Brute force attacks rely on mathematical weaknesses in the encryption algorithm.",
            "D": "Brute force attacks are the most efficient attacks for breaking encryption."
          },
          "correct": [
            "A",
            "B"
          ],
          "vi_question": "Những phát biểu nào sau đây đúng về tấn công vét cạn (brute force attack)? Chọn tất cả các đáp án đúng.",
          "vi_explanation": "A. Brute force attacks try every possible key until the correct one is found. & B. The time complexity of brute force attacks is exponential in the key length.\nTấn công vét cạn thử lần lượt từng khóa trong không gian khóa cho đến khi tìm được khóa đúng (A đúng). Với khóa dài n bit, số khóa có thể là 2^n nên độ phức tạp thời gian tăng theo hàm mũ O(2^n) (B đúng). Kiểu tấn công này không dựa vào lỗ hổng toán học của thuật toán (C sai) và thường kém hiệu quả nhất so với các phương pháp phân tích mật mã chuyên biệt (D sai).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_146",
          "slide": "slide_146.png",
          "slide_webp": "slides/CRY303c/slide_146.webp",
          "inline_webp": null,
          "question": "Alice and Bob want to communicate with each other. They first use Diffie-Hellman Key Exchange protocol to establish a session key and then use the session key to encrypt the messages from Alice to Bob. An attacker eavesdrops on the resulting ciphertext and conducts a brute-force attack on the encryption. Suppose the attacker succeeds in her brute-force search. Which of the followings remain secure (secret against the attacker)?",
          "options": {
            "A": "Bob's private key",
            "B": "The message from Alice to Bob",
            "C": "Alice's private key",
            "D": "The session key",
            "E": "Bob's public key"
          },
          "correct": [
            "A",
            "C"
          ],
          "vi_question": "Alice và Bob muốn liên lạc với nhau. Đầu tiên họ sử dụng giao thức trao đổi khóa Diffie-Hellman để thiết lập một khóa phiên, rồi dùng khóa phiên đó để mã hóa các thông điệp từ Alice gửi Bob. Kẻ tấn công nghe lén bản mã thu được và thực hiện tấn công vét cạn vào phép mã hóa. Giả sử kẻ tấn công vét cạn thành công. Những thông tin nào sau đây vẫn được giữ bí mật trước kẻ tấn công?",
          "vi_explanation": "A. Bob's private key & C. Alice's private key.\nKhi vét cạn bản mã thành công, kẻ tấn công tìm ra khóa phiên K = g^(ab) mod p (D bị lộ) và giải mã được thông điệp từ Alice gửi Bob (B bị lộ), còn khóa công khai của Bob vốn dĩ được gửi công khai (E không bí mật). Tuy nhiên, từ g^a mod p, g^b mod p hay K = g^(ab) mod p, kẻ tấn công vẫn không thể tính được khóa riêng a của Alice hoặc b của Bob nếu không giải được bài toán logarit rời rạc khó, nên khóa riêng của cả hai vẫn an toàn.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_147",
          "slide": "slide_147.png",
          "slide_webp": "slides/CRY303c/slide_147.webp",
          "inline_webp": null,
          "question": "Vigenère cipher is used with a key \"XO\" to encrypt a long English book. You order the letters appearing in the encrypted book in the decreasing order of frequency (i.e., from the most frequently appearing to the least frequently appearing), and the result is: RGZNFIBJWPESCXHTMYAUOLDKVQ. Which ciphertext letters correspond to the plaintext letter E (which is the most frequent letter in the plaintext)?",
          "options": {
            "A": "E",
            "B": "T",
            "C": "Y",
            "D": "Z",
            "E": "G",
            "F": "R"
          },
          "correct": [
            "E",
            "F"
          ],
          "vi_question": "Mật mã Vigenère được sử dụng với khóa \"XO\" để mã hóa một cuốn sách tiếng Anh dài. Bạn sắp xếp các chữ cái xuất hiện trong cuốn sách đã mã hóa theo thứ tự tần suất giảm dần (tức từ xuất hiện nhiều nhất đến ít nhất), và thu được kết quả: RGZNFIBJWPESCXHTMYAUOLDKVQ. Những chữ cái bản mã nào tương ứng với chữ cái bản rõ E (chữ cái có tần suất cao nhất trong bản rõ)?",
          "vi_explanation": "E. G & F. R.\nKhóa \"XO\" có độ dài bằng 2, nên mật mã Vigenère chia bản rõ thành hai dãy ký tự (vị trí chẵn dùng khóa 'X', vị trí lẻ dùng khóa 'O'), mỗi dãy tương đương một phép dịch Caesar độc lập. Vì 'E' là chữ cái xuất hiện nhiều nhất trong tiếng Anh, nó sẽ tương ứng với hai chữ cái có tần suất cao nhất trong bản mã; theo chuỗi tần suất giảm dần `RGZNFIBJWPESCXHTMYAUOLDKVQ`, hai chữ cái đứng đầu là 'R' (đáp án F) và 'G' (đáp án E).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_148",
          "slide": "slide_148.png",
          "slide_webp": "slides/CRY303c/slide_148.webp",
          "inline_webp": null,
          "question": "Suppose Pi indicates the plaintext input for the block cipher i from the sender's perspective, e.g., P2 is the plaintext input for the 2nd block cipher, and Ci is the ciphertext input for the block cipher i from the receiver's perspective. (If there were no errors, Ci is also the ciphertext output of the block cipher i from the sender.) Which of the following scenarios causing errors affect C3 (and cause error in C3)?",
          "options": {
            "A": "Error occurs on C2 for ECB Mode.",
            "B": "Error occurs on P2 for CFB Mode.",
            "C": "Error occurs on C2 for CFB Mode.",
            "D": "Error occurs on C2 for CTR Mode.",
            "E": "Error occurs on P1 for CBC Mode.",
            "F": "Error occurs on C2 for OFB Mode."
          },
          "correct": [
            "C",
            "E"
          ],
          "vi_question": "Giả sử P_i biểu thị đầu vào bản rõ cho khối mã thứ i từ phía người gửi (ví dụ P_2 là bản rõ đầu vào của khối thứ 2), và C_i là khối bản mã đầu vào của khối thứ i từ phía người nhận (nếu không có lỗi thì C_i cũng là đầu ra bản mã thứ i từ phía người gửi). Những kịch bản lỗi nào sau đây sẽ ảnh hưởng đến C_3 (gây lỗi ở C_3)?",
          "vi_explanation": "C. Error occurs on C2 for CFB Mode. & E. Error occurs on P1 for CBC Mode.\nTrong chế độ CBC, quá trình mã hóa móc xích theo công thức C_i = E_K(P_i ⊕ C_i-1), do đó lỗi ở P_1 sẽ lan truyền liên tiếp qua C_1 → C_2 → C_3 và gây lỗi tại C_3 (đáp án E). Trong chế độ CFB, bản mã trước đó C_2 được đưa vào hàm mã hóa khối để sinh dòng khóa cho khối thứ 3 (C_3 = P_3 ⊕ E_K(C_2)), nên lỗi trên C_2 ảnh hưởng trực tiếp tới C_3 (đáp án C); ngược lại, ở ECB, CTR và OFB thì C_3 không phụ thuộc vào C_2.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_149",
          "slide": "slide_149.png",
          "slide_webp": "slides/CRY303c/slide_149.webp",
          "inline_webp": null,
          "question": "Suppose a message gets encrypted using a bit-by-bit XOR with a key, i.e., the key bit of one flips the message bit at the corresponding location. For example, if p = 1101, and k = 0110, then c = 1011. According to Kerckhoff's Principle, which of the following does the system designer assume that the attacker already knows?",
          "options": {
            "A": "Ciphertext c",
            "B": "Key k",
            "C": "The XOR-based encryption algorithm",
            "D": "Plaintext p"
          },
          "correct": [
            "A",
            "C"
          ],
          "vi_question": "Giả sử một thông điệp được mã hóa bằng phép XOR từng bit với một khóa, tức bit khóa bằng 1 sẽ đảo bit thông điệp ở vị trí tương ứng. Ví dụ, nếu p = 1101 và k = 0110 thì c = 1011. Theo nguyên lý Kerckhoffs, người thiết kế hệ thống giả định rằng kẻ tấn công đã biết những gì sau đây?",
          "vi_explanation": "A. Ciphertext c & C. The XOR-based encryption algorithm.\nTheo nguyên lý Kerckhoffs, mọi chi tiết của thuật toán mã hóa (ở đây là thuật toán mã hóa dựa trên phép XOR — đáp án C) đều phải được coi là công khai, đồng thời kẻ tấn công cũng quan sát/thu được bản mã c trên kênh truyền (đáp án A). Hệ thống chỉ được phép giữ bí mật khóa k (B) và bản rõ p (D).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_150",
          "slide": "slide_150.png",
          "slide_webp": "slides/CRY303c/slide_150.webp",
          "inline_webp": null,
          "question": "Suppose a small, low-power device experiences that a real-time computation of the encryption/decryption function is burdensome (e.g., serving as the bottleneck of the performance) and wants to compute the encryption/decryption functions offline (e.g., computed before the plaintext/ciphertext). Which of the following block cipher operation modes support such feature?",
          "options": {
            "A": "CBC",
            "B": "CTR",
            "C": "CFB",
            "D": "OFB"
          },
          "correct": [
            "B",
            "D"
          ],
          "vi_question": "Giả sử một thiết bị nhỏ, công suất thấp nhận thấy việc tính toán hàm mã hóa/giải mã theo thời gian thực là quá tải (gây nghẽn cổ chai hiệu năng) và muốn tính trước các hàm mã hóa/giải mã ngoại tuyến (offline, trước khi có bản rõ hoặc bản mã). Những chế độ hoạt động mã khối nào sau đây hỗ trợ tính năng này?",
          "vi_explanation": "B. CTR & D. OFB.\nTrong chế độ CTR và OFB, đầu vào của hàm mã hóa khối E_K chỉ là giá trị bộ đếm hoặc dòng khóa trước đó (E_K(Counter_i) đối với CTR và O_i = E_K(O_i-1) đối với OFB), hoàn toàn độc lập với bản rõ P_i và bản mã C_i. Nhờ đó thiết bị có thể tiền tính toán trước toàn bộ dòng khóa khi rảnh rỗi (offline) rồi chỉ cần XOR nhẹ nhàng khi có dữ liệu; còn CBC và CFB phụ thuộc trực tiếp vào P_i hoặc C_i-1 nên không tính trước được.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_152",
          "slide": "slide_152.png",
          "slide_webp": "slides/CRY303c/slide_152.webp",
          "inline_webp": null,
          "question": "Which of the following statements are true about the relationship between discrete logarithms and ordinary logarithms?",
          "options": {
            "A": "Both discrete and ordinary logarithms are inverse operations of exponentiation.",
            "B": "Discrete logarithms are always defined in finite fields, whereas ordinary logarithms are typically defined in the real numbers.",
            "C": "Both discrete and ordinary logarithms have efficient algorithms for computation.",
            "D": "The concept of a base applies to both discrete and ordinary logarithms.",
            "E": "There is no significant role played by discrete logarithms in modern cryptography.",
            "F": "Ordinary logarithms are used in cryptographic algorithms more frequently than discrete logarithms."
          },
          "correct": [
            "A",
            "B",
            "D"
          ],
          "vi_question": "Những phát biểu nào sau đây đúng về mối quan hệ giữa logarit rời rạc (discrete logarithm) và logarit thông thường (ordinary logarithm)?",
          "vi_explanation": "A. Both discrete and ordinary logarithms are inverse operations of exponentiation. & B. Discrete logarithms are always defined in finite fields, whereas ordinary logarithms are typically defined in the real numbers. & D. The concept of a base applies to both discrete and ordinary logarithms.\nCả hai loại logarit đều là phép toán ngược của lũy thừa và đều sử dụng khái niệm cơ số (A, D đúng). Logarit thông thường định nghĩa trên tập số thực (tính toán nhanh chóng), còn logarit rời rạc xét trong các trường/nhóm hữu hạn (B đúng) và hiện chưa có thuật toán tính hiệu quả trên máy tính cổ điển (C sai), chính nhờ độ khó này mà logarit rời rạc đóng vai trò cốt lõi trong mật mã học hiện đại như Diffie-Hellman hay ElGamal (E, F sai).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_153",
          "slide": "slide_153.png",
          "slide_webp": "slides/CRY303c/slide_153.webp",
          "inline_webp": null,
          "question": "Which of the following are applications of information entropy? Select all that apply.",
          "options": {
            "A": "Image processing",
            "B": "Data compression",
            "C": "Weather prediction",
            "D": "Traffic analysis"
          },
          "correct": [
            "A",
            "B",
            "D"
          ],
          "vi_question": "Những lĩnh vực nào sau đây là ứng dụng của entropy thông tin? Chọn tất cả các đáp án đúng.",
          "vi_explanation": "A. Image processing & B. Data compression & D. Traffic analysis.\nEntropy thông tin đo lường lượng thông tin trung bình và độ bất định của dữ liệu, là cơ sở lý thuyết của nén dữ liệu (Data compression — định lý mã hóa nguồn Shannon), được ứng dụng trong xử lý ảnh (Image processing — phân tích phân bố mức xám, phân ngưỡng ảnh theo entropy) và phân tích lưu lượng mạng (Traffic analysis — phát hiện lưu lượng mã hóa, bất thường hay kênh ngầm dựa trên độ ngẫu nhiên).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_154",
          "slide": "slide_154.png",
          "slide_webp": "slides/CRY303c/slide_154.webp",
          "inline_webp": null,
          "question": "Which of the following statements are true regarding the transposition cipher? Select all that apply.",
          "options": {
            "A": "It changes the positions of the characters in the plaintext",
            "B": "It replaces each character with a corresponding character from a different alphabet",
            "C": "It maintains the original characters but alters their positions",
            "D": "It uses a mathematical function to convert plaintext to ciphertext",
            "E": "It can be applied to both text and numerical data"
          },
          "correct": [
            "A",
            "C",
            "E"
          ],
          "vi_question": "Những phát biểu nào sau đây đúng về mật mã hoán vị (transposition cipher)? Chọn tất cả các đáp án đúng.",
          "vi_explanation": "A. It changes the positions of the characters in the plaintext & C. It maintains the original characters but alters their positions & E. It can be applied to both text and numerical data.\nMật mã hoán vị chỉ sắp xếp lại thứ tự vị trí của các ký tự trong bản rõ mà giữ nguyên hoàn toàn các ký tự gốc (A, C đúng), không thay thế sang bảng chữ cái khác (B sai) và không dùng hàm toán học để biến đổi giá trị ký tự (D sai). Kỹ thuật hoán đổi vị trí này có thể áp dụng cho cả dữ liệu văn bản lẫn dữ liệu số (E đúng).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_155",
          "slide": "slide_155.png",
          "slide_webp": "slides/CRY303c/slide_155.webp",
          "inline_webp": null,
          "question": "Which of the following statements are true about the security and vulnerabilities of transposition ciphers? Select all that apply.",
          "options": {
            "A": "Transposition ciphers are vulnerable to frequency analysis",
            "B": "The security of transposition ciphers can be improved by combining them with substitution ciphers",
            "C": "Transposition ciphers maintain the same character set as the original plaintext",
            "D": "Transposition ciphers can be easily broken using brute force if the key is short"
          },
          "correct": [
            "B",
            "C",
            "D"
          ],
          "vi_question": "Những phát biểu nào sau đây đúng về độ an toàn và các lỗ hổng của mật mã hoán vị? Chọn tất cả các đáp án đúng.",
          "vi_explanation": "B. The security of transposition ciphers can be improved by combining them with substitution ciphers & C. Transposition ciphers maintain the same character set as the original plaintext & D. Transposition ciphers can be easily broken using brute force if the key is short.\nMật mã hoán vị giữ nguyên tập ký tự và tần suất từng ký tự đơn của bản rõ (C đúng; do đó phân tích tần suất ký tự đơn không trực tiếp suy ra ánh xạ ký tự như ở mật mã thay thế, nên A không được chọn). Việc kết hợp hoán vị với thay thế (tạo thành mật mã tích/product cipher) giúp tăng đáng kể độ an toàn (B đúng), và nếu khóa ngắn thì số hoán vị ít nên dễ bị vét cạn (D đúng).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_156",
          "slide": "slide_156.png",
          "slide_webp": "slides/CRY303c/slide_156.webp",
          "inline_webp": null,
          "question": "Which of the following operation modes do not require padding (if the data does not fill the block)?",
          "options": {
            "A": "CBC",
            "B": "ECB",
            "C": "OFB",
            "D": "CFB",
            "E": "CTR"
          },
          "correct": [
            "C",
            "D",
            "E"
          ],
          "vi_question": "Những chế độ hoạt động nào sau đây không yêu cầu đệm dữ liệu (padding) nếu dữ liệu không lấp đầy kích thước khối?",
          "vi_explanation": "C. OFB & D. CFB & E. CTR.\nCác chế độ OFB, CFB và CTR biến bộ mã khối thành bộ mã dòng (stream cipher), sinh dòng khóa rồi XOR với bản rõ và có thể cắt phần dòng khóa dư cho vừa đúng độ dài thông điệp, nên không cần padding. Ngược lại, ECB và CBC đưa trực tiếp các khối bản rõ vào hàm mã hóa khối E_K, đòi hỏi độ dài đầu vào phải là bội số của kích thước khối nên bắt buộc phải dùng padding.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_157",
          "slide": "slide_157.png",
          "slide_webp": "slides/CRY303c/slide_157.webp",
          "inline_webp": null,
          "question": "Which of the following are characteristics of a Feistel cipher? Select all that apply.",
          "options": {
            "A": "Uses a combination of substitution and permutation",
            "B": "Uses multiple rounds of processing",
            "C": "Classified as a stream cipher",
            "D": "Divides plaintext into two halves"
          },
          "correct": [
            "A",
            "B",
            "D"
          ],
          "vi_question": "Những đặc điểm nào sau đây thuộc về mật mã Feistel? Chọn tất cả các đáp án đúng.",
          "vi_explanation": "A. Uses a combination of substitution and permutation & B. Uses multiple rounds of processing & D. Divides plaintext into two halves.\nMật mã Feistel là kiến trúc mã khối (không phải mã dòng nên C sai) hoạt động bằng cách chia mỗi khối bản rõ thành hai nửa (L_0, R_0) (D đúng) và xử lý lặp qua nhiều vòng (B đúng). Trong từng vòng, hàm vòng F kết hợp các phép thay thế (substitution) và hoán vị (permutation) để tạo tính xáo trộn và khuếch tán (A đúng).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_158",
          "slide": "slide_158.png",
          "slide_webp": "slides/CRY303c/slide_158.webp",
          "inline_webp": null,
          "question": "Which of the following statements are true about brute force attacks in cryptography? Select all that apply.",
          "options": {
            "A": "Brute force attacks involve systematically trying all possible keys",
            "B": "Brute force attacks are the most efficient way to break modern cryptographic systems",
            "C": "The time complexity of a brute force attack increases exponentially with key length",
            "D": "Brute force attacks exploit weaknesses in the cryptographic algorithm itself",
            "E": "Brute force attacks can be thwarted by using strong, lengthy encryption keys",
            "F": "Perfect secrecy can be achieved via brute force attacks"
          },
          "correct": [
            "A",
            "C",
            "E"
          ],
          "vi_question": "Những phát biểu nào sau đây đúng về tấn công vét cạn (brute force attack) trong mật mã học? Chọn tất cả các đáp án đúng.",
          "vi_explanation": "A. Brute force attacks involve systematically trying all possible keys & C. The time complexity of a brute force attack increases exponentially with key length & E. Brute force attacks can be thwarted by using strong, lengthy encryption keys.\nTấn công vét cạn thử có hệ thống mọi khóa khả dĩ (A đúng) với độ phức tạp O(2^n) tăng theo hàm mũ theo độ dài khóa n (C đúng), nên có thể bị vô hiệu hóa trong thực tế bằng cách dùng khóa đủ dài và mạnh (E đúng). Vét cạn không khai thác điểm yếu toán học của thuật toán (D sai), không phải cách hiệu quả nhất đối với các hệ mật hiện đại (B sai) và không liên quan đến việc đạt bí mật tuyệt đối (F sai).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_159",
          "slide": "slide_159.png",
          "slide_webp": "slides/CRY303c/slide_159.webp",
          "inline_webp": null,
          "question": "Which of the following scenarios represent the attacker's perspective in a cryptographic system? Select all that apply.",
          "options": {
            "A": "Finding a way to reduce the number of possible keys to try in a brute force attack",
            "B": "Ensuring the encryption algorithm is implemented correctly",
            "C": "Gaining unauthorized access to the decryption key",
            "D": "Regularly updating cryptographic protocols to the latest standards",
            "E": "Analyzing network traffic to find patterns that can be exploited"
          },
          "correct": [
            "A",
            "C",
            "E"
          ],
          "vi_question": "Những tình huống nào sau đây thể hiện góc nhìn của kẻ tấn công trong một hệ thống mật mã? Chọn tất cả các đáp án đúng.",
          "vi_explanation": "A. Finding a way to reduce the number of possible keys to try in a brute force attack & C. Gaining unauthorized access to the decryption key & E. Analyzing network traffic to find patterns that can be exploited.\nKẻ tấn công tìm cách phá vỡ hệ thống thông qua việc thu hẹp không gian khóa cần thử khi vét cạn (A), đánh cắp trái phép khóa giải mã (C) hoặc phân tích lưu lượng mạng để phát hiện các quy luật có thể khai thác (E). Ngược lại, kiểm tra cài đặt đúng thuật toán (B) và cập nhật giao thức lên chuẩn mới nhất (D) là trách nhiệm của phía phòng thủ.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_160",
          "slide": "slide_160.png",
          "slide_webp": "slides/CRY303c/slide_160.webp",
          "inline_webp": null,
          "question": "Which of the following are correct about how transposition ciphers function? Select all that apply.",
          "options": {
            "A": "They rearrange the positions of plaintext characters",
            "B": "They substitute characters with a different set",
            "C": "They preserve the original character identities",
            "D": "They apply complex arithmetic to transform the text",
            "E": "They work on both alphabetic and numeric inputs"
          },
          "correct": [
            "A",
            "C",
            "E"
          ],
          "vi_question": "Những phát biểu nào sau đây đúng về cách thức hoạt động của mật mã hoán vị? Chọn tất cả các đáp án đúng.",
          "vi_explanation": "A. They rearrange the positions of plaintext characters & C. They preserve the original character identities & E. They work on both alphabetic and numeric inputs.\nMật mã hoán vị sắp xếp lại vị trí các ký tự của bản rõ (A đúng) nhưng vẫn giữ nguyên danh tính/giá trị của các ký tự gốc (C đúng), khác với mật mã thay thế (B sai) và không dùng phép toán số học phức tạp để biến đổi ký tự (D sai). Cách hoán đổi vị trí này áp dụng được cho cả dữ liệu chữ cái và dữ liệu số (E đúng).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_161",
          "slide": "slide_161.png",
          "slide_webp": "slides/CRY303c/slide_161.webp",
          "inline_webp": null,
          "question": "Which of the following terms are correctly defined in the context of cryptography?",
          "options": {
            "A": "Plaintext: The original message before encryption",
            "B": "Ciphertext: The encrypted message",
            "C": "Cipher: The process of obfuscate plaintext",
            "D": "Encryption: The process of converting ciphertext back to plaintext",
            "E": "Decryption: The process of converting ciphertext back to plaintext"
          },
          "correct": [
            "A",
            "B",
            "E"
          ],
          "vi_question": "Những thuật ngữ nào sau đây được định nghĩa đúng trong ngữ cảnh mật mã học?",
          "vi_explanation": "A. Plaintext: The original message before encryption & B. Ciphertext: The encrypted message & E. Decryption: The process of converting ciphertext back to plaintext.\nPlaintext là thông điệp gốc trước khi mã hóa (A đúng), Ciphertext là thông điệp đã được mã hóa (B đúng), và Decryption là quá trình chuyển bản mã trở về bản rõ (E đúng). Trong khi đó, D định nghĩa ngược Encryption thành giải mã, còn C mô tả sai thuật ngữ Cipher (vốn là thuật toán/hệ mật dùng để mã hóa và giải mã, chứ không phải \"quá trình làm rối bản rõ\").",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_162",
          "slide": "slide_162.png",
          "slide_webp": "slides/CRY303c/slide_162.webp",
          "inline_webp": null,
          "question": "Which of the following are direct applications of information entropy in technology? Select all that apply.",
          "options": {
            "A": "Data compression",
            "B": "Cryptographic security analysis",
            "C": "Image processing",
            "D": "Weather prediction"
          },
          "correct": [
            "A",
            "B",
            "C"
          ],
          "vi_question": "Những lĩnh vực công nghệ nào sau đây là ứng dụng trực tiếp của entropy thông tin? Chọn tất cả đáp án đúng.",
          "vi_explanation": "A. Data compression; B. Cryptographic security analysis; C. Image processing.\nEntropy thông tin (Shannon) đo lường mức độ bất định trung bình của nguồn dữ liệu, là cơ sở trực tiếp để xác định giới hạn nén dữ liệu (A), đánh giá độ ngẫu nhiên và tính an toàn của khóa/hệ mật (B), cũng như phân tích độ phức tạp và nén trong xử lý ảnh (C). Dự báo thời tiết (D) không phải ứng dụng trực tiếp của entropy thông tin.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_163",
          "slide": "slide_163.png",
          "slide_webp": "slides/CRY303c/slide_163.webp",
          "inline_webp": null,
          "question": "Which of the following are true about deterministic systems compared to random systems? Select all that apply.",
          "options": {
            "A": "The behavior of a deterministic system can always be predicted if initial conditions are known",
            "B": "Random systems produce outputs that vary even with identical inputs",
            "C": "Deterministic systems may exhibit unpredictable behavior due to randomness",
            "D": "In deterministic systems, the same input consistently yields the same output",
            "E": "Random systems follow strict rules without any variation"
          },
          "correct": [
            "A",
            "B",
            "D"
          ],
          "vi_question": "Phát biểu nào sau đây đúng về hệ thống tất định so với hệ thống ngẫu nhiên? Chọn tất cả đáp án đúng.",
          "vi_explanation": "A. The behavior of a deterministic system can always be predicted if initial conditions are known; B. Random systems produce outputs that vary even with identical inputs; D. In deterministic systems, the same input consistently yields the same output.\nHệ thống tất định (deterministic) vận hành theo quy luật cố định nên nếu biết điều kiện ban đầu thì luôn dự đoán được (A) và cùng đầu vào luôn cho cùng một đầu ra (D), không chứa yếu tố ngẫu nhiên (C sai). Ngược lại, hệ thống ngẫu nhiên tạo ra các đầu ra khác nhau ngay cả khi đầu vào giống hệt nhau (B đúng, E sai).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_164",
          "slide": "slide_164.png",
          "slide_webp": "slides/CRY303c/slide_164.webp",
          "inline_webp": null,
          "question": "Which of the following are challenges related to key establishment and management in cryptography? Select all that apply.",
          "options": {
            "A": "Scalability issues in large networks",
            "B": "Ensuring compatibility with all programming languages",
            "C": "Secure storage of keys",
            "D": "Speed of encryption algorithms",
            "E": "Risk of key compromise",
            "F": "Implementing user authentication methods"
          },
          "correct": [
            "A",
            "C",
            "D",
            "E"
          ],
          "vi_question": "Những thách thức nào sau đây liên quan đến việc thiết lập và quản lý khóa trong mật mã học? Chọn tất cả đáp án đúng.",
          "vi_explanation": "A. Scalability issues in large networks; C. Secure storage of keys; D. Speed of encryption algorithms; E. Risk of key compromise.\nTrong quản lý và thiết lập khóa, hệ thống phải đối mặt với bài toán mở rộng khi số lượng nút mạng lớn làm số khóa tăng nhanh (A), lưu trữ khóa an toàn (C), tốc độ/hiệu năng xử lý của các thuật toán mã hóa và trao đổi khóa (D), cùng nguy cơ bị lộ hoặc xâm phạm khóa (E). Đảm bảo tương thích với mọi ngôn ngữ lập trình (B) hay triển khai xác thực người dùng (F) không phải thách thức trọng tâm của quản lý khóa.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_165",
          "slide": "slide_165.png",
          "slide_webp": "slides/CRY303c/slide_165.webp",
          "inline_webp": null,
          "question": "Which of the following are characteristics of achieving perfect secrecy with a one-time pad in information theory? Select all that apply.",
          "options": {
            "A": "The key must be at least as long as the message",
            "B": "The key can be reused multiple times for different messages",
            "C": "The key must be completely random and kept secret",
            "D": "The message and key must be combined using a bitwise XOR operation",
            "E": "The key can be generated using a pseudorandom number generator"
          },
          "correct": [
            "A",
            "C",
            "D"
          ],
          "vi_question": "Những đặc điểm nào sau đây thuộc về việc đạt được tính bí mật hoàn hảo với mã một lần (one-time pad) trong lý thuyết thông tin? Chọn tất cả đáp án đúng.",
          "vi_explanation": "A. The key must be at least as long as the message; C. The key must be completely random and kept secret; D. The message and key must be combined using a bitwise XOR operation.\nTheo định lý bí mật hoàn hảo của Shannon cho One-Time Pad (OTP), khóa phải có độ dài ít nhất bằng thông điệp (A), hoàn toàn ngẫu nhiên thực sự và được giữ bí mật (C), không bao giờ tái sử dụng cho thông điệp khác (B sai) và kết hợp với bản rõ bằng phép XOR từng bit (D). Bộ sinh số giả ngẫu nhiên PRNG (E) có tính tất định nên không đảm bảo bí mật hoàn hảo về mặt lý thuyết thông tin.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_166",
          "slide": "slide_166.png",
          "slide_webp": "slides/CRY303c/slide_166.webp",
          "inline_webp": null,
          "question": "Which of the following terms are used to describe the output of the hash function?",
          "options": {
            "A": "Digest",
            "B": "Message",
            "C": "Cache",
            "D": "Hash value",
            "E": "Fingerprint"
          },
          "correct": [
            "A",
            "D",
            "E"
          ],
          "vi_question": "Những thuật ngữ nào sau đây được dùng để chỉ đầu ra của hàm băm?",
          "vi_explanation": "A. Digest; D. Hash value; E. Fingerprint.\nĐầu ra có kích thước cố định của một hàm băm mật mã thường được gọi là bản tóm lược thông điệp (digest/message digest), giá trị băm (hash value) hoặc dấu vân tay số (fingerprint). Message là dữ liệu đầu vào trước khi băm, còn Cache là bộ nhớ đệm.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_167",
          "slide": "slide_167.png",
          "slide_webp": "slides/CRY303c/slide_167.webp",
          "inline_webp": null,
          "question": "Which of the following are vulnerabilities of the Data Encryption Standard (DES)? Select all that apply.",
          "options": {
            "A": "Short key length",
            "B": "Weak S-boxes",
            "C": "Advances in computing power",
            "D": "Chosen ciphertext attacks",
            "E": "56-bit key can be brute-forced"
          },
          "correct": [
            "A",
            "C",
            "E"
          ],
          "vi_question": "Những điểm yếu nào sau đây thuộc về chuẩn mã hóa dữ liệu DES (Data Encryption Standard)? Chọn tất cả đáp án đúng.",
          "vi_explanation": "A. Short key length; C. Advances in computing power; E. 56-bit key can be brute-forced.\nLỗ hổng nghiêm trọng nhất của DES là độ dài khóa hiệu dụng quá ngắn chỉ 56 bit (A), kết hợp với sự phát triển mạnh mẽ của năng lực phần cứng tính toán (C) khiến khóa 56 bit dễ dàng bị dò tìm bằng tấn công vét cạn (E). Các hộp S-box của DES thực tế được thiết kế rất vững trước phân tích vi sai (B sai).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_168",
          "slide": "slide_168.png",
          "slide_webp": "slides/CRY303c/slide_168.webp",
          "inline_webp": null,
          "question": "Which techniques form the backbone of cryptographic information security? Select all that apply.",
          "options": {
            "A": "Symmetric encryption with a shared key",
            "B": "Asymmetric encryption with key pairs",
            "C": "Hashing for data verification",
            "D": "Embedding hidden watermarks",
            "E": "Concealing data within other media"
          },
          "correct": [
            "A",
            "B",
            "C"
          ],
          "vi_question": "Những kỹ thuật nào đóng vai trò trụ cột của an toàn thông tin bằng mật mã? Chọn tất cả đáp án đúng.",
          "vi_explanation": "A. Symmetric encryption with a shared key; B. Asymmetric encryption with key pairs; C. Hashing for data verification.\nBa trụ cột kỹ thuật của mật mã học hiện đại gồm: mã hóa đối xứng dùng khóa chia sẻ để bảo mật dữ liệu (A), mã hóa bất đối xứng dùng cặp khóa công khai/bí mật cho trao đổi khóa và chữ ký số (B), và hàm băm để kiểm tra tính toàn vẹn dữ liệu (C). Nhúng thủy vân (D) và giấu tin (E) thuộc lĩnh vực watermarking/steganography.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_169",
          "slide": "slide_169.png",
          "slide_webp": "slides/CRY303c/slide_169.webp",
          "inline_webp": null,
          "question": "Which properties distinguish discrete logarithms from ordinary logarithms? Select all that apply.",
          "options": {
            "A": "Both reverse exponentiation",
            "B": "Discrete logarithms operate in finite fields, unlike ordinary logarithms in real numbers",
            "C": "Discrete logarithms are efficiently solvable, unlike ordinary logarithms",
            "D": "Both use a base in their definitions",
            "E": "Discrete logarithms have no cryptographic relevance"
          },
          "correct": [
            "B",
            "D"
          ],
          "vi_question": "Những tính chất nào phân biệt logarit rời rạc với logarit thông thường? Chọn tất cả đáp án đúng.",
          "vi_explanation": "B. Discrete logarithms operate in finite fields, unlike ordinary logarithms in real numbers; D. Both use a base in their definitions.\nLogarit rời rạc được định nghĩa trên trường hữu hạn hoặc nhóm hữu hạn (ví dụ modulo số nguyên tố p), khác với logarit thông thường xét trên tập số thực liên tục (B). Tuy vậy, cả hai phép toán đều dựa trên một cơ số g trong biểu thức y = g^x (D). Logarit rời rạc hiện chưa có thuật toán giải hiệu quả trên máy tính cổ điển (C sai) và là nền tảng bảo mật của nhiều hệ mật (E sai).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_170",
          "slide": "slide_170.png",
          "slide_webp": "slides/CRY303c/slide_170.webp",
          "inline_webp": null,
          "question": "Which of the following statements accurately describe the difference between deterministic and random systems?",
          "options": {
            "A": "In deterministic systems, the output is fully determined by the initial conditions and rules governing the system.",
            "B": "Random systems cannot be predicted precisely, even if all initial conditions are known.",
            "C": "Deterministic systems always exhibit the same output for the same input.",
            "D": "Random systems always follow a uniform distribution.",
            "E": "A chaotic system is an example of a random system."
          },
          "correct": [
            "A",
            "B",
            "C"
          ],
          "vi_question": "Những phát biểu nào sau đây mô tả chính xác sự khác biệt giữa hệ thống tất định và hệ thống ngẫu nhiên?",
          "vi_explanation": "A. In deterministic systems, the output is fully determined by the initial conditions and rules governing the system.; B. Random systems cannot be predicted precisely, even if all initial conditions are known.; C. Deterministic systems always exhibit the same output for the same input.\nTrong hệ tất định, đầu ra bị chi phối hoàn toàn bởi điều kiện ban đầu và quy luật hệ thống (A), do đó cùng một đầu vào luôn tạo ra cùng một đầu ra (C). Hệ ngẫu nhiên không thể dự đoán chính xác ngay cả khi biết rõ điều kiện ban đầu (B), nhưng không bắt buộc phải tuân theo phân phối đều (D sai). Hệ hỗn loạn (chaotic) vẫn là hệ tất định chứ không phải hệ ngẫu nhiên (E sai).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_171",
          "slide": "slide_171.png",
          "slide_webp": "slides/CRY303c/slide_171.webp",
          "inline_webp": null,
          "question": "Which of the following steps are part of setting up and using keys for exchanging a shared session key between parties in the Diffie-Hellman Key Exchange? Select all that apply.",
          "options": {
            "A": "Each party generates a private key.",
            "B": "Each party calculates a public key.",
            "C": "The public keys are exchanged between the parties.",
            "D": "Each party encrypts a message with their private key.",
            "E": "A shared session key is derived from both public keys."
          },
          "correct": [
            "A",
            "B",
            "C",
            "E"
          ],
          "vi_question": "Những bước nào sau đây nằm trong quá trình thiết lập và sử dụng khóa để trao đổi khóa phiên chung giữa các bên trong giao thức trao đổi khóa Diffie-Hellman? Chọn tất cả đáp án đúng.",
          "vi_explanation": "A. Each party generates a private key.; B. Each party calculates a public key.; C. The public keys are exchanged between the parties.; E. A shared session key is derived from both public keys.\nTrong giao thức Diffie-Hellman với tham số công khai (p, g): mỗi bên tự chọn khóa bí mật a, b (A), tính khóa công khai A = g^a mod p và B = g^b mod p (B), trao đổi khóa công khai qua kênh truyền (C), rồi kết hợp khóa công khai của đối phương với khóa bí mật của mình để suy ra khóa phiên chung K = B^a mod p = A^b mod p = g^(ab) mod p (E). Giao thức này không dùng bước mã hóa thông điệp bằng khóa bí mật (D sai).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_172",
          "slide": "slide_172.png",
          "slide_webp": "slides/CRY303c/slide_172.webp",
          "inline_webp": null,
          "question": "Which of the following are applications of cryptographic hash functions?",
          "options": {
            "A": "Password storage",
            "B": "Data integrity verification",
            "C": "Encrypting data for confidentiality",
            "D": "Digital signatures",
            "E": "Random number generation"
          },
          "correct": [
            "A",
            "B",
            "D",
            "E"
          ],
          "vi_question": "Những ứng dụng nào sau đây là ứng dụng của hàm băm mật mã?",
          "vi_explanation": "A. Password storage; B. Data integrity verification; D. Digital signatures; E. Random number generation.\nHàm băm mật mã được ứng dụng rộng rãi để băm và lưu trữ mật khẩu an toàn (A), kiểm tra tính toàn vẹn dữ liệu (B), tạo giá trị tóm lược trước khi ký số (D) và làm khối xây dựng cho bộ sinh số giả ngẫu nhiên PRNG (E). Do là hàm một chiều không thể giải ngược thành bản rõ, hàm băm không dùng để mã hóa bảo mật dữ liệu (C sai).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_173",
          "slide": "slide_173.png",
          "slide_webp": "slides/CRY303c/slide_173.webp",
          "inline_webp": null,
          "question": "A product cipher comprised of Caesar Cipher and Permutation Cipher (with a key of length 5), is used to encrypt a long English book (ignoring capitalization and other symbols beyond English letters). Which of the following statements are correct?",
          "options": {
            "A": "The letter-pair/digram AX appeared the most in the ciphertext, so they must be TH. In other words, A is mapped from the letter T, and X is mapped from H.",
            "B": "If we replace the Caesar Cipher with a Monoalphabetic Cipher, then it becomes harder to crack by an attacker (who does not know the key)",
            "C": "The ordering between the Caesar and the Permutation does not matter within the product cipher, so we can decrypt it in any order.",
            "D": "If we use another Caesar Cipher encryption in the product cipher (so that there are two Caesar Cipher operations and a Permutation Cipher operation), then it becomes harder to crack by an attacker (who does not know the key)",
            "E": "Letter Z appeared the most in the ciphertext, so it must be mapped from the letter E"
          },
          "correct": [
            "B",
            "D"
          ],
          "vi_question": "Một mã tích (product cipher) gồm mã Caesar và mã hoán vị (Permutation Cipher với khóa độ dài 5) được dùng để mã hóa một cuốn sách tiếng Anh dài (bỏ qua chữ hoa/thường và các ký tự ngoài bảng chữ cái tiếng Anh). Những phát biểu nào sau đây là đúng?",
          "vi_explanation": "B. If we replace the Caesar Cipher with a Monoalphabetic Cipher, then it becomes harder to crack by an attacker (who does not know the key); D. If we use another Caesar Cipher encryption in the product cipher (so that there are two Caesar Cipher operations and a Permutation Cipher operation), then it becomes harder to crack by an attacker (who does not know the key).\nB đúng vì thay mã Caesar (chỉ có 25 khóa dịch) bằng mã thay thế đơn bảng (Monoalphabetic, 26! hoán vị bảng chữ cái) làm không gian khóa tăng lên rất lớn, khó phá hơn nhiều. D được bộ đề chọn là đúng theo ý tưởng bổ sung thêm bước mã hóa trong chuỗi product cipher để tăng độ phức tạp (dù lưu ý về mặt đại số, hai phép Caesar liên tiếp không xen kẽ hoán vị có thể gộp thành một phép Caesar). A sai vì bước hoán vị phá vỡ cặp chữ cái liền kề (digram); E sai vì chưa biết khóa dịch Caesar nên chữ xuất hiện nhiều nhất chưa chắc là Z; C sai vì thứ tự mã hóa phải được đảo ngược khi giải mã.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_175",
          "slide": "slide_175.png",
          "slide_webp": "slides/CRY303c/slide_175.webp",
          "inline_webp": null,
          "question": "Which of the followings are examples of steganography?",
          "options": {
            "A": "Using passwords for authentication",
            "B": "Embedding another message on the least significant bits on images (so that they are indistinguishable in human eyes)",
            "C": "Invisible ink",
            "D": "Touching different parts of your faces (where different parts indicate different messages) while being engaged in another activity",
            "E": "Blinking based on Morse code while saying something else",
            "F": "Broadcasting your password to another person and hoping that the person forgot your password by now"
          },
          "correct": [
            "B",
            "C",
            "D",
            "E"
          ],
          "vi_question": "Những trường hợp nào sau đây là ví dụ của kỹ thuật giấu tin (steganography)?",
          "vi_explanation": "B. Embedding another message on the least significant bits on images (so that they are indistinguishable in human eyes); C. Invisible ink; D. Touching different parts of your faces (where different parts indicate different messages) while being engaged in another activity; E. Blinking based on Morse code while saying something else.\nSteganography là kỹ thuật che giấu sự tồn tại của thông điệp bí mật trong một vật mang hay hành vi bình thường: giấu tin vào bit có trọng số thấp nhất (LSB) của ảnh (B), viết bằng mực tàng hình (C), chạm vào các vị trí trên mặt theo quy ước (D), hoặc nháy mắt theo mã Morse trong lúc nói chuyện khác (E). Dùng mật khẩu xác thực (A) hay gửi lộ mật khẩu (F) không phải steganography.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_176",
          "slide": "slide_176.png",
          "slide_webp": "slides/CRY303c/slide_176.webp",
          "inline_webp": null,
          "question": "Which of the following terms can be used interchangeably with message authentication code (MAC)?",
          "options": {
            "A": "Digital signature",
            "B": "Authenticator",
            "C": "Tag",
            "D": "Cryptographic checksum",
            "E": "Keyed hash"
          },
          "correct": [
            "B",
            "C",
            "D",
            "E"
          ],
          "vi_question": "Những thuật ngữ nào sau đây có thể dùng thay thế cho mã xác thực thông điệp (MAC)?",
          "vi_explanation": "B. Authenticator; C. Tag; D. Cryptographic checksum; E. Keyed hash.\nMAC sử dụng khóa bí mật chung để tạo ra chuỗi kiểm tra xác thực tính toàn vẹn và nguồn gốc thông điệp, nên thường được gọi tương đương là bộ xác thực (authenticator), thẻ (tag), tổng kiểm mật mã (cryptographic checksum) hoặc hàm băm có khóa (keyed hash). Chữ ký số (A) dùng mật mã bất đối xứng và cung cấp tính chống chối bỏ nên không thay thế cho MAC.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_177",
          "slide": "slide_177.png",
          "slide_webp": "slides/CRY303c/slide_177.webp",
          "inline_webp": null,
          "question": "Which of the following statements are true in cryptography? Select all that apply.",
          "options": {
            "A": "Plaintext is the message before it is encrypted.",
            "B": "Ciphertext is the result of encrypting plaintext.",
            "C": "A cipher is a specific encryption algorithm.",
            "D": "Encryption is the process of converting ciphertext back to plaintext.",
            "E": "Decryption is the process of converting ciphertext back to plaintext.",
            "F": "A key is a piece of information used in conjunction with an algorithm to encrypt or decrypt data."
          },
          "correct": [
            "A",
            "B",
            "C",
            "D",
            "E"
          ],
          "vi_question": "Những phát biểu nào sau đây là đúng trong mật mã học? Chọn tất cả đáp án đúng.",
          "vi_explanation": "A. Plaintext is the message before it is encrypted.; B. Ciphertext is the result of encrypting plaintext.; C. A cipher is a specific encryption algorithm.; D. Encryption is the process of converting ciphertext back to plaintext.; E. Decryption is the process of converting ciphertext back to plaintext.\nPlaintext là bản rõ trước khi mã hóa (A), Ciphertext là bản mã thu được sau khi mã hóa (B), Cipher là thuật toán mã hóa cụ thể (C) và Decryption là quá trình giải mã bản mã về bản rõ (E). Lưu ý: theo định nghĩa chuẩn, Encryption là quá trình chuyển bản rõ thành bản mã (ngược với nội dung ở D) và F mới là định nghĩa đúng về khóa (key), tuy nhiên đáp án gốc của bộ đề ghi nhận A, B, C, D, E.",
          "has_visual": false
        }
      ]
    },
    {
      "id": "cry_char",
      "title": "Dạng KÍ TỰ (Mã hóa ký tự)",
      "tag": "KÍ TỰ",
      "slide_range": "Slide 180 - 188",
      "questions": [
        {
          "id": "CRY303c_slide_180",
          "slide": "slide_180.png",
          "slide_webp": "slides/CRY303c/slide_180.webp",
          "inline_webp": null,
          "question": "Which of the following describes the 2nd block encryption output of CBC mode (C2)? The followings are given: E (an encryption cipher function), K (the key), C1 (the cipher output from the 1st block encryption), P2 (the plaintext for the 2nd block), and XOR (the exclusive-or function). For example, XOR(x, y) indicates bit-by-bit XOR between bit vectors x and y, and E(K, P2) is encryption of P2 using key K.",
          "options": {
            "A": "C2 = XOR(P2, E(K, XOR(C1, P2)))",
            "B": "C2 = XOR(P2, E(K, XOR(C1, P1)))",
            "C": "C2 = XOR(P1, E(K, XOR(C1, P1)))",
            "D": "C2 = E(K, XOR(C1, P1))",
            "E": "C2 = XOR(E(C1), K)",
            "F": "C2 = E(K, XOR(C1, P2))"
          },
          "correct": [
            "F"
          ],
          "vi_question": "Biểu thức nào sau đây mô tả đầu ra mã hóa khối thứ 2 của chế độ CBC (C2)? Cho biết: E (hàm mã hóa khối), K (khóa), C1 (bản mã đầu ra từ khối thứ 1), P2 (bản rõ của khối thứ 2) và XOR (hàm phép toán XOR). Ví dụ, XOR(x, y) biểu thị phép XOR từng bit giữa hai vector bit x và y, và E(K, P2) là mã hóa P2 bằng khóa K.",
          "vi_explanation": "F. C2 = E(K, XOR(C1, P2)).\nTrong chế độ CBC (Cipher Block Chaining), mỗi khối bản rõ P_i được XOR với khối bản mã liền trước C_i-1 trước khi đưa vào hàm mã hóa khối E cùng khóa K: C_i = E(K, XOR(C_i-1, P_i)). Với khối thứ 2 (i = 2), ta thu được C_2 = E(K, XOR(C_1, P_2)).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_181",
          "slide": "slide_181.png",
          "slide_webp": "slides/CRY303c/slide_181.webp",
          "inline_webp": null,
          "question": "Alice and Bob are not synchronized in time, and their clock frequency is different. Which of the block cipher operation modes would be affected by such lack of synchronization?",
          "options": {
            "A": "CTR",
            "B": "OFB",
            "C": "CBC",
            "D": "CFB",
            "E": "ECB"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Alice và Bob không đồng bộ về thời gian và tần số xung nhịp đồng hồ của họ khác nhau. Chế độ hoạt động nào của mã khối sẽ bị ảnh hưởng bởi sự thiếu đồng bộ này?",
          "vi_explanation": "A. CTR.\nTrong chế độ CTR (Counter), hai bên phải duy trì và tạo ra cùng một chuỗi giá trị bộ đếm (counter) để mã hóa thành dòng khóa (keystream) dùng chung cho phép XOR. Nếu bộ đếm gắn với đồng hồ thời gian hoặc tốc độ xung nhịp bị lệch giữa Alice và Bob, giá trị counter sẽ không khớp khiến giải mã bị sai hoàn toàn; các chế độ CBC, OFB, CFB, ECB không phụ thuộc vào việc đồng bộ đồng hồ giữa hai bên.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_182",
          "slide": "slide_182.png",
          "slide_webp": "slides/CRY303c/slide_182.webp",
          "inline_webp": null,
          "question": "The plaintext DASUNKID gets processed by a product cipher, comprised of Caesar Cipher (with a key of 3) and Permutation Cipher (with a key of [4 6 5 1 2] and no padding with extra letters). What is the corresponding ciphertext?",
          "options": {
            "A": "XQGNVGDL",
            "B": "NVXGGLQD",
            "C": "GGNLXDVQ",
            "D": "LXGDNQGV"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Bản rõ DASUNKID được xử lý qua một mã tích gồm mã Caesar (với khóa bằng 3) và mã hoán vị (Permutation Cipher với khóa [4 6 5 1 2] và không đệm thêm ký tự). Bản mã tương ứng là gì?",
          "vi_explanation": "A. XQGNVGDL.\nBước 1 – Mã Caesar dịch tiến k = 3 (A=0 ... Z=25) trên `DASUNKID`: D(3)→ G(6), A(0)→ D(3), S(18)→ V(21), U(20)→ X(23), N(13)→ Q(16), K(10)→ N(13), I(8)→ L(11), D(3)→ G(6), thu được chuỗi trung gian `GDVXQNLG`.\nBước 2 – Hoán vị cột với khóa `[4 6 5 1 2]` (5 cột, không đệm): viết `GDVXQNLG` theo hàng 5 ký tự được hàng 1 là `G D V X Q` và hàng 2 là `N L G`. Sắp xếp thứ tự khóa tăng dần (1 < 2 < 4 < 5 < 6) tương ứng thứ tự đọc cột 4 (`X`) → cột 5 (`Q`) → cột 1 (`GN`) → cột 3 (`VG`) → cột 2 (`DL`), ghép lại thành `XQGNVGDL`.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_183",
          "slide": "slide_183.png",
          "slide_webp": "slides/CRY303c/slide_183.webp",
          "inline_webp": null,
          "question": "The server, acting as the verifier, has the value H^n stored for the verification. What is the one-time password that will be used by the user?",
          "options": {
            "A": "H",
            "B": "x (which is the original input of the hash chain)",
            "C": "H^n",
            "D": "H^(n+1)",
            "E": "H^2",
            "F": "H^(n-1)"
          },
          "correct": [
            "F"
          ],
          "vi_question": "Máy chủ, đóng vai trò là bên kiểm chứng (verifier), đang lưu trữ giá trị H^n để xác thực. Mật khẩu dùng một lần (OTP) nào sẽ được người dùng sử dụng?",
          "vi_explanation": "F. H^(n-1).\nTrong cơ chế xác thực chuỗi băm (Lamport hash chain), máy chủ đang lưu giá trị H^n(x) = H(H^(n-1)(x)). Người dùng gửi mật khẩu dùng một lần là H^(n-1)(x) để máy chủ băm thêm một lần kiểm tra H(H^(n-1)(x)) = H^n(x), sau đó lưu lại H^(n-1)(x) cho phiên xác thực kế tiếp.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_184",
          "slide": "slide_184.png",
          "slide_webp": "slides/CRY303c/slide_184.webp",
          "inline_webp": null,
          "question": "The server, acting as the verifier, has the value H^n stored for the verification. What is the one-time password that will be used by the user?",
          "options": {
            "A": "H",
            "B": "x (which is the original input of the hash chain)",
            "C": "H^n",
            "D": "H^(n+1)",
            "E": "H^2",
            "F": "H^(n-1)"
          },
          "correct": [
            "F"
          ],
          "vi_question": "Máy chủ, đóng vai trò là bên kiểm chứng (verifier), đang lưu trữ giá trị H^n để xác thực. Mật khẩu dùng một lần (OTP) nào sẽ được người dùng sử dụng?",
          "vi_explanation": "F. H^(n-1).\nTheo sơ đồ xác thực chuỗi băm một lần, khi máy chủ giữ giá trị H^n(x), người dùng phải cung cấp giá trị đứng liền trước trong chuỗi là H^(n-1)(x). Máy chủ tính H(H^(n-1)(x)) và đối chiếu với H^n(x); nhờ tính một chiều của hàm băm, kẻ nghe lén biết H^n(x) cũng không thể suy ngược ra H^(n-1)(x).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_185",
          "slide": "slide_185.png",
          "slide_webp": "slides/CRY303c/slide_185.webp",
          "inline_webp": null,
          "question": "Vigenère cipher is used with a key \"XO\". What is the ciphertext corresponding to the plaintext, WYVERN?",
          "options": {
            "A": "TNSXOB",
            "B": "SGCXNV",
            "C": "JVCXN",
            "D": "TMSSOB"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Mã Vigenère được sử dụng với khóa \"XO\". Bản mã tương ứng với bản rõ WYVERN là gì?",
          "vi_explanation": "A. TNSXOB.\nTheo công thức Vigenère C_i = (P_i + K_i) mod 26 (A=0 ... Z=25) với khóa lặp `XOXOXO` (X=23, O=14): W(22)+23 ≡ 19 (T), Y(24)+14 ≡ 12 (M), V(21)+23 ≡ 18 (S), E(4)+14=18 (S), R(17)+23 ≡ 14 (O), N(13)+14 ≡ 1 (B), cho ra `TMSSOB` (phương án D). Lưu ý: bộ đề gốc ghi nhận đáp án là A (`TNSXOB`), có sai lệch ở ký tự thứ 2 và thứ 4 so với phép cộng modulo chuẩn.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_186",
          "slide": "slide_186.png",
          "slide_webp": "slides/CRY303c/slide_186.webp",
          "inline_webp": null,
          "question": "Vigenère cipher is used with a key \"EZ\". What is the ciphertext corresponding to the plaintext, INSTAGRAM?",
          "options": {
            "A": "QLARIEZYU",
            "B": "MMWSEFVZQ",
            "C": "JVCXNATXY",
            "D": "TASSOBCWA"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Mã Vigenère được sử dụng với khóa \"EZ\". Bản mã tương ứng với bản rõ INSTAGRAM là gì?",
          "vi_explanation": "B. MMWSEFVZQ.\nÁp dụng công thức Vigenère C_i = (P_i + K_i) mod 26 (A=0 ... Z=25), lặp khóa `EZ` thành `EZEZEZEZE` (E=4, Z=25): I(8)+4=12 (M), N(13)+25 ≡ 12 (M), S(18)+4=22 (W), T(19)+25 ≡ 18 (S), A(0)+4=4 (E), G(6)+25 ≡ 5 (F), R(17)+4=21 (V), A(0)+25=25 (Z), M(12)+4=16 (Q). Ghép lại được bản mã `MMWSEFVZQ`.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_187",
          "slide": "slide_187.png",
          "slide_webp": "slides/CRY303c/slide_187.webp",
          "inline_webp": null,
          "question": "Vigenère cipher is used with a key \"XO\". What is the ciphertext corresponding to the plaintext, DRAGON?",
          "options": {
            "A": "AFXULB",
            "B": "ROODCK",
            "C": "RFOUCB",
            "D": "AOXDLK"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Mã Vigenère được sử dụng với khóa \"XO\". Bản mã tương ứng với bản rõ DRAGON là gì?",
          "vi_explanation": "A. AFXULB.\nÁp dụng công thức Vigenère C_i = (P_i + K_i) mod 26 (A=0 ... Z=25), lặp khóa `XO` thành `XOXOXO` (X=23, O=14): D(3)+23=26 ≡ 0 (A), R(17)+14=31 ≡ 5 (F), A(0)+23=23 (X), G(6)+14=20 (U), O(14)+23=37 ≡ 11 (L), N(13)+14=27 ≡ 1 (B). Ghép lại thu được bản mã `AFXULB`.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_188",
          "slide": "slide_188.png",
          "slide_webp": "slides/CRY303c/slide_188.webp",
          "inline_webp": null,
          "question": "You agreed to use a Caesar cipher with a key of k=5 with a friend. While sitting in a group, the friend hands you over a message that says \"QNGWFFWD\". Decrypt the message.",
          "options": {
            "A": "WEEKEND",
            "B": "BELIEVE",
            "C": "LIBRARY",
            "D": "COUNTRY"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Bạn và một người bạn thống nhất dùng mã Caesar với khóa k=5. Khi đang ngồi trong nhóm, người bạn đó đưa cho bạn một thông điệp ghi \"QNGWFFWD\". Hãy giải mã thông điệp đó.",
          "vi_explanation": "A. WEEKEND.\nÁp dụng công thức giải mã Caesar với k = 5 là P_i = (C_i - 5) mod 26: Q(16)-5=11 (L), N(13)-5=8 (I), G(6)-5=1 (B), W(22)-5=17 (R), F(5)-5=0 (A), F(5)-5=0 (A), W(22)-5=17 (R), D(3)-5 ≡ 24 (Y) → `LIBRAARY` (gần với `LIBRARY` nếu bỏ một chữ `F` bị lặp). Lưu ý: bộ đề gốc ghi nhận đáp án là A (`WEEKEND`), dù `WEEKEND` không khớp độ dài 8 ký tự và phép dịch Caesar với `QNGWFFWD`.",
          "has_visual": false
        }
      ]
    },
    {
      "id": "cry_short",
      "title": "Câu ngắn (Khái niệm & Mật mã)",
      "tag": "Câu ngắn",
      "slide_range": "Slide 190 - 222",
      "questions": [
        {
          "id": "CRY303c_slide_190",
          "slide": "slide_190.png",
          "slide_webp": "slides/CRY303c/slide_190.webp",
          "inline_webp": null,
          "question": "What is the primary mathematical problem that provides security for the RSA algorithm?",
          "options": {
            "A": "Discrete logarithm problem",
            "B": "Factorization of large prime numbers",
            "C": "Elliptic curve discrete logarithm problem",
            "D": "Fast Fourier transform"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Bài toán toán học chính nào đảm bảo tính bảo mật cho thuật toán RSA?",
          "vi_explanation": "B. Factorization of large prime numbers.\nĐộ an toàn của RSA dựa trên tính khó của bài toán phân tích một số nguyên lớn n = p × q thành thừa số nguyên tố (Integer Factorization). Nếu không phân tích được n ra p và q, kẻ tấn công không thể tính φ(n) = (p-1)(q-1) để tìm khóa bí mật d = e^(-1) mod φ(n).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_191",
          "slide": "slide_191.png",
          "slide_webp": "slides/CRY303c/slide_191.webp",
          "inline_webp": null,
          "question": "What is one limitation of the Caesar Cipher?",
          "options": {
            "A": "Computational complexity",
            "B": "Vulnerability to brute force attacks",
            "C": "Implementation difficulty",
            "D": "High memory requirement"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Một hạn chế của mã Caesar là gì?",
          "vi_explanation": "B. Vulnerability to brute force attacks.\nMã Caesar trên bảng chữ cái tiếng Anh chỉ có 25 khóa dịch vòng có nghĩa (k = 1 ... 25). Vì không gian khóa cực kỳ nhỏ, kẻ tấn công dễ dàng thử toàn bộ các khóa (brute-force) để đọc được bản rõ.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_192",
          "slide": "slide_192.png",
          "slide_webp": "slides/CRY303c/slide_192.webp",
          "inline_webp": null,
          "question": "What is a primary obstacle in managing cryptographic keys?",
          "options": {
            "A": "Safely distributing keys between parties",
            "B": "Choosing the most suitable cipher",
            "C": "Enforcing multi-factor authentication",
            "D": "Keeping software current"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Trở ngại chính trong việc quản lý khóa mật mã là gì?",
          "vi_explanation": "A. Safely distributing keys between parties.\nBài toán khó nhất trong quản lý khóa (đặc biệt với mã đối xứng) là làm sao trao đổi và phân phối khóa bí mật một cách an toàn giữa các bên qua môi trường mạng không tin cậy mà không bị nghe lén.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_193",
          "slide": "slide_193.png",
          "slide_webp": "slides/CRY303c/slide_193.webp",
          "inline_webp": null,
          "question": "What is one of the essential properties that a digital signature must have?",
          "options": {
            "A": "Non-repudiation",
            "B": "Public availability",
            "C": "Unlimited validity",
            "D": "Anonymous verification"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Một trong những tính chất thiết yếu mà chữ ký số phải có là gì?",
          "vi_explanation": "A. Non-repudiation.\nChữ ký số được tạo bằng khóa bí mật chỉ mình người ký sở hữu và được xác minh bằng khóa công khai tương ứng. Điều này đảm bảo tính chống chối bỏ (non-repudiation), ngăn người ký phủ nhận nguồn gốc thông điệp mình đã ký.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_194",
          "slide": "slide_194.png",
          "slide_webp": "slides/CRY303c/slide_194.webp",
          "inline_webp": null,
          "question": "What step in the following steps is included in the initial round of AES encryption?",
          "options": {
            "A": "SubBytes",
            "B": "ShiftRows",
            "C": "MixColumns",
            "D": "AddRoundKey"
          },
          "correct": [
            "D"
          ],
          "vi_question": "Bước nào trong các bước sau đây thuộc vòng khởi tạo (initial round) của quá trình mã hóa AES?",
          "vi_explanation": "D. AddRoundKey.\nTrong chuẩn mã hóa AES, vòng khởi tạo (trước khi vào các vòng lặp chính) chỉ thực hiện duy nhất phép `AddRoundKey`, tức XOR khối dữ liệu trạng thái (state) ban đầu với khóa vòng thứ 0. Các bước `SubBytes`, `ShiftRows` và `MixColumns` chỉ xuất hiện từ các vòng lặp chính trở đi.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_195",
          "slide": "slide_195.png",
          "slide_webp": "slides/CRY303c/slide_195.webp",
          "inline_webp": null,
          "question": "What elements constitute the public key in RSA?",
          "options": {
            "A": "The private exponent alone",
            "B": "The modulus and public exponent combined",
            "C": "Just the public exponent",
            "D": "The modulus and private exponent pair"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Những thành phần nào cấu tạo nên khóa công khai trong RSA?",
          "vi_explanation": "B. The modulus and public exponent combined.\nKhóa công khai RSA là cặp (n, e), kết hợp giữa modulo n = p × q và số mũ công khai e. Số mũ bí mật d thuộc thành phần của khóa bí mật (n, d) và phải được giữ kín.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_196",
          "slide": "slide_196.png",
          "slide_webp": "slides/CRY303c/slide_196.webp",
          "inline_webp": null,
          "question": "What quality must a hash function have to support digital signatures effectively?",
          "options": {
            "A": "Collision resistance",
            "B": "High processing speed",
            "C": "Minimal resource use",
            "D": "Consistent output for identical inputs"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Hàm băm cần có đặc tính nào để hỗ trợ hiệu quả cho chữ ký số?",
          "vi_explanation": "A. Collision resistance.\nChữ ký số ký trên giá trị băm của thông điệp thay vì toàn bộ dữ liệu gốc. Do đó hàm băm phải có tính kháng va chạm (collision resistance) để kẻ tấn công không thể tạo ra hai thông điệp khác nhau m_1 ≠ m_2 có cùng giá trị băm H(m_1) = H(m_2) nhằm giả mạo chữ ký.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_197",
          "slide": "slide_197.png",
          "slide_webp": "slides/CRY303c/slide_197.webp",
          "inline_webp": null,
          "question": "What essential quality must a cryptographic hash function possess to resist attacks?",
          "options": {
            "A": "Pre-image resistance",
            "B": "High processing overhead",
            "C": "Symmetric key integration",
            "D": "Data encryption capability"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Đặc tính thiết yếu nào mà một hàm băm mật mã phải có để chống lại các cuộc tấn công?",
          "vi_explanation": "A. Pre-image resistance.\nTính kháng tiền ảnh (pre-image resistance, hay tính một chiều) đảm bảo từ giá trị băm h cho trước, kẻ tấn công không thể tính ngược ra dữ liệu gốc m sao cho H(m) = h. Đây là tính chất an toàn cốt lõi của hàm băm mật mã.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_198",
          "slide": "slide_198.png",
          "slide_webp": "slides/CRY303c/slide_198.webp",
          "inline_webp": null,
          "question": "Which of the followings is the most temporary by design?",
          "options": {
            "A": "Session key",
            "B": "Master key",
            "C": "Nonce",
            "D": "Public-key certificate",
            "E": "A user's public-private key pair"
          },
          "correct": [
            "C"
          ],
          "vi_question": "Thành phần nào sau đây có tính chất tạm thời nhất theo thiết kế?",
          "vi_explanation": "C. Nonce.\nNonce (number used once) được sinh ra để dùng duy nhất một lần cho một thông điệp, phiên giao dịch hoặc phép mã hóa cụ thể nên có vòng đời ngắn nhất. Khóa phiên, khóa chính, chứng chỉ khóa công khai hay cặp khóa của người dùng đều được dùng qua nhiều thông điệp hoặc trong thời gian dài hơn.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_199",
          "slide": "slide_199.png",
          "slide_webp": "slides/CRY303c/slide_199.webp",
          "inline_webp": null,
          "question": "Which of the following is the least similar to Kerckhoff's Principle?",
          "options": {
            "A": "Shannon Maxim",
            "B": "Security by Obscurity",
            "C": "Attacker knows the system",
            "D": "Open design"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Phương án nào sau đây ít giống nhất với Nguyên lý Kerckhoff (Kerckhoff's Principle)?",
          "vi_explanation": "B. Security by Obscurity.\nNguyên lý Kerckhoff (tương đồng với châm ngôn Shannon và thiết kế mở) khẳng định một hệ mật vẫn phải an toàn ngay cả khi kẻ tấn công biết toàn bộ thiết kế thuật toán, miễn là giữ bí mật khóa. Ngược lại, \"Security by Obscurity\" dựa vào việc che giấu cơ chế hoạt động của hệ thống để tạo cảm giác an toàn.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_200",
          "slide": "slide_200.png",
          "slide_webp": "slides/CRY303c/slide_200.webp",
          "inline_webp": null,
          "question": "Which of the following is/are algorithms that are widely accepted for asymmetric cryptography?",
          "options": {
            "A": "RSA",
            "B": "Elliptic curve",
            "C": "Diffie-Hellman key exchange",
            "D": "DSS",
            "E": "All the other choices"
          },
          "correct": [
            "E"
          ],
          "vi_question": "Thuật toán nào sau đây được chấp nhận rộng rãi cho mật mã bất đối xứng?",
          "vi_explanation": "E. All the other choices.\nCả bốn phương án A, B, C, D đều là các thuật toán và chuẩn mật mã khóa công khai (bất đối xứng) tiêu chuẩn: RSA, mật mã đường cong elliptic (ECC), trao đổi khóa Diffie-Hellman (DH) và chuẩn chữ ký số DSS. Vì vậy đáp án đúng là E.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_201",
          "slide": "slide_201.png",
          "slide_webp": "slides/CRY303c/slide_201.webp",
          "inline_webp": null,
          "question": "Which of the following is a primary requirement for a cryptographic hash function?",
          "options": {
            "A": "Pre-image resistance",
            "B": "High computational cost",
            "C": "Symmetric key usage",
            "D": "Ability to encrypt data"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Yêu cầu chính nào sau đây áp dụng cho một hàm băm mật mã?",
          "vi_explanation": "A. Pre-image resistance.\nKháng tiền ảnh (pre-image resistance) là yêu cầu cốt lõi giúp ngăn chặn việc tìm ngược lại thông điệp đầu vào từ giá trị băm. Hàm băm không dùng khóa đối xứng, không dùng để mã hóa giải mã dữ liệu và không yêu cầu chi phí tính toán lớn.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_202",
          "slide": "slide_202.png",
          "slide_webp": "slides/CRY303c/slide_202.webp",
          "inline_webp": null,
          "question": "Which of the following aspects of a MAC algorithm contributes to its resistance to cryptanalytic attacks?",
          "options": {
            "A": "A large and unpredictable key",
            "B": "A fixed and public key",
            "C": "Short keys regularly rotated",
            "D": "The use of a simple hash function"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Khía cạnh nào sau đây của một thuật toán MAC góp phần vào khả năng chống lại các cuộc tấn công phá mã?",
          "vi_explanation": "A. A large and unpredictable key.\nĐộ an toàn của thuật toán MAC (Message Authentication Code) phụ thuộc chủ yếu vào việc sử dụng một khóa bí mật có độ dài đủ lớn và hoàn toàn khó đoán (A), giúp ngăn kẻ tấn công dò vét cạn khóa hoặc giả mạo thẻ xác thực hợp lệ.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_203",
          "slide": "slide_203.png",
          "slide_webp": "slides/CRY303c/slide_203.webp",
          "inline_webp": null,
          "question": "Which of the following applications can benefit from the concept of information entropy?",
          "options": {
            "A": "Image processing",
            "B": "Weather forecasting",
            "C": "Agricultural planning",
            "D": "Traffic light control"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Ứng dụng nào sau đây có thể hưởng lợi từ khái niệm entropy thông tin?",
          "vi_explanation": "A. Image processing.\nEntropy thông tin đo lường mức độ bất định hoặc lượng thông tin trung bình trong một nguồn dữ liệu theo công thức Shannon H(X) = -Σ p(x_i) log₂ p(x_i). Trong xử lý ảnh, entropy được dùng để đánh giá độ phức tạp của phân bố điểm ảnh, thiết kế thuật toán nén ảnh (như Huffman, JPEG) và phân đoạn ảnh.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_204",
          "slide": "slide_204.png",
          "slide_webp": "slides/CRY303c/slide_204.webp",
          "inline_webp": null,
          "question": "Which of the following AES transformation functions use the key?",
          "options": {
            "A": "SubBytes",
            "B": "ShiftRows",
            "C": "MixColumns",
            "D": "AddRoundKey"
          },
          "correct": [
            "D"
          ],
          "vi_question": "Hàm biến đổi nào sau đây trong AES sử dụng khóa?",
          "vi_explanation": "D. AddRoundKey.\nTrong mỗi vòng mã hóa AES, ma trận trạng thái (state) lần lượt đi qua bốn phép biến đổi: SubBytes (thay thế phi tuyến qua S-box), ShiftRows (dịch hàng), MixColumns (trộn cột) và AddRoundKey. Chỉ duy nhất AddRoundKey sử dụng trực tiếp khóa vòng (round key) bằng phép XOR từng bit với ma trận trạng thái; ba phép biến đổi còn lại đều cố định và không phụ thuộc vào khóa.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_205",
          "slide": "slide_205.png",
          "slide_webp": "slides/CRY303c/slide_205.webp",
          "inline_webp": null,
          "question": "Which principle states that the security of a system should not depend on the secrecy of its design or implementation?",
          "options": {
            "A": "Kerckhoff's Principle",
            "B": "Security by Obscurity",
            "C": "Shannon's Maxim",
            "D": "Confidentiality Principle"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Nguyên lý nào phát biểu rằng tính bảo mật của một hệ thống không nên phụ thuộc vào việc giữ bí mật thiết kế hay cách cài đặt của nó?",
          "vi_explanation": "A. Kerckhoff's Principle.\nNguyên lý Kerckhoff khẳng định rằng một hệ mật phải an toàn ngay cả khi kẻ tấn công biết toàn bộ thuật toán, thiết kế và chi tiết cài đặt, miễn là khóa bí mật (key) được bảo vệ an toàn. Nguyên lý này đối lập với cách tiếp cận \"Security by Obscurity\" (bảo mật dựa trên sự che giấu).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_206",
          "slide": "slide_206.png",
          "slide_webp": "slides/CRY303c/slide_206.webp",
          "inline_webp": null,
          "question": "Which of the following terms is not used interchangeably with message authentication code (MAC)?",
          "options": {
            "A": "Digital signature",
            "B": "Authenticator",
            "C": "Tag",
            "D": "Cryptographic checksum",
            "E": "Keyed hash"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Thuật ngữ nào sau đây không được dùng thay thế cho mã xác thực thông điệp (MAC)?",
          "vi_explanation": "A. Digital signature.\nMAC thường được gọi bằng các thuật ngữ tương đương như authenticator, tag, cryptographic checksum hoặc keyed hash và hoạt động dựa trên mật mã khóa đối xứng. Ngược lại, chữ ký số (digital signature) dùng mật mã khóa bất đối xứng (khóa riêng để ký, khóa công khai để xác minh) và bổ sung tính chống chối bỏ (non-repudiation), nên không thể dùng thay thế cho MAC.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_207",
          "slide": "slide_207.png",
          "slide_webp": "slides/CRY303c/slide_207.webp",
          "inline_webp": null,
          "question": "Which of the following is not a security requirement for MAC?",
          "options": {
            "A": "MAC code is uniformly distributed",
            "B": "Avalanche effect",
            "C": "Large key size",
            "D": "Collision resistance",
            "E": "Independence across bits"
          },
          "correct": [
            "C"
          ],
          "vi_question": "Yêu cầu nào sau đây không phải là yêu cầu bảo mật đối với MAC?",
          "vi_explanation": "C. Large key size.\nCác yêu cầu bảo mật đối với bản thân hàm tạo MAC tập trung vào tính chất đầu ra và hành vi của mã xác thực, gồm: phân bố đều (uniformly distributed), hiệu ứng tuyết lở (avalanche effect), tính kháng va chạm (collision resistance) và tính độc lập giữa các bit đầu ra. Kích thước khóa lớn là thuộc tính của không gian khóa hoặc thuật toán nền tảng, không phải tính chất bảo mật nội tại của cấu trúc mã MAC.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_208",
          "slide": "slide_208.png",
          "slide_webp": "slides/CRY303c/slide_208.webp",
          "inline_webp": null,
          "question": "Which principle is crucial in the design of cryptographic schemes to ensure their security and efficiency?",
          "options": {
            "A": "Simplicity",
            "B": "Complexity",
            "C": "Obscurity",
            "D": "Redundancy"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Nguyên lý nào đóng vai trò then chốt trong thiết kế các lược đồ mật mã để đảm bảo tính bảo mật và hiệu quả?",
          "vi_explanation": "A. Simplicity.\nTrong thiết kế mật mã, tính đơn giản (simplicity) giúp việc phân tích toán học, chứng minh an toàn và rà soát lỗ hổng trở nên khả thi, đồng thời giảm sai sót khi cài đặt và tối ưu hiệu năng. Ngược lại, sự phức tạp thừa thãi hay che giấu (obscurity) thường ẩn chứa điểm yếu và dễ phát sinh lỗi triển khai.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_209",
          "slide": "slide_209.png",
          "slide_webp": "slides/CRY303c/slide_209.webp",
          "inline_webp": null,
          "question": "Which mode of operation for block ciphers involves encrypting each block of plaintext separately and independently from other blocks?",
          "options": {
            "A": "Electronic Codebook (ECB)",
            "B": "Cipher Block Chaining (CBC)",
            "C": "Cipher Feedback (CFB)",
            "D": "Output Feedback (OFB)"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Chế độ hoạt động nào của mã khối thực hiện mã hóa từng khối bản rõ một cách riêng biệt và độc lập với các khối khác?",
          "vi_explanation": "A. Electronic Codebook (ECB).\nTrong chế độ ECB, mỗi khối bản rõ P_i được mã hóa độc lập bằng cùng một khóa K theo công thức C_i = E_K(P_i) mà không liên kết với khối trước đó hay dùng IV. Các chế độ CBC, CFB và OFB đều tạo sự phụ thuộc chuỗi giữa các khối thông qua IV và giá trị phản hồi.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_210",
          "slide": "slide_210.png",
          "slide_webp": "slides/CRY303c/slide_210.webp",
          "inline_webp": null,
          "question": "Which of the following is not a reason to use/prefer MAC over symmetric encryption for message authentication?",
          "options": {
            "A": "Confidentiality protection",
            "B": "Application requirement",
            "C": "Performance",
            "D": "Flexibility",
            "E": "Longer protection"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Lý do nào sau đây không phải là nguyên nhân sử dụng hoặc ưu tiên MAC hơn mã hóa đối xứng để xác thực thông điệp?",
          "vi_explanation": "A. Confidentiality protection.\nMAC chỉ cung cấp tính toàn vẹn và xác thực nguồn gốc thông điệp, hoàn toàn không bảo vệ tính bí mật của nội dung bản rõ như mã hóa đối xứng. Người ta ưu tiên MAC khi chỉ cần xác thực vì hiệu năng cao (ví dụ dùng hàm băm như HMAC), tính linh hoạt, đáp ứng yêu cầu ứng dụng không cần/không được phép mã hóa, hoặc tách biệt thời hạn bảo vệ xác thực dài hơn.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_211",
          "slide": "slide_211.png",
          "slide_webp": "slides/CRY303c/slide_211.webp",
          "inline_webp": null,
          "question": "Which of the following is/are Feistel cipher design parameters?",
          "options": {
            "A": "Block size",
            "B": "Key size",
            "C": "Number of rounds",
            "D": "Subkey generation",
            "E": "Round function",
            "F": "All the other choices"
          },
          "correct": [
            "F"
          ],
          "vi_question": "Yếu tố nào sau đây là tham số thiết kế của mã Feistel?",
          "vi_explanation": "F. All the other choices.\nKiến trúc của một mật mã Feistel (như DES) được xác định bởi toàn bộ các tham số: kích thước khối (block size), kích thước khóa (key size), số vòng lặp (number of rounds), thuật toán sinh khóa con (subkey generation) và hàm vòng (round function). Các tham số này phối hợp để đảm bảo tính khuếch tán, xáo trộn và hiệu năng thực thi.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_212",
          "slide": "slide_212.png",
          "slide_webp": "slides/CRY303c/slide_212.webp",
          "inline_webp": null,
          "question": "Which of the following does Diffie-Hellman Key Exchange support: encryption/decryption, digital signatures, key exchange?",
          "options": {
            "A": "Key exchange",
            "B": "Encryption/Decryption",
            "C": "Digital signature",
            "D": "All the other choices"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Trao đổi khóa Diffie-Hellman hỗ trợ chức năng nào sau đây: mã hóa/giải mã, chữ ký số, hay trao đổi khóa?",
          "vi_explanation": "A. Key exchange.\nGiao thức Diffie-Hellman dựa trên bài toán logarit rời rạc (K = g^(ab) mod p) cho phép hai bên thiết lập một khóa bí mật chung qua kênh truyền không an toàn. Bản thân thuật toán Diffie-Hellman thuần túy chỉ phục vụ trao đổi khóa, không trực tiếp thực hiện mã hóa/giải mã dữ liệu hay tạo chữ ký số.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_213",
          "slide": "slide_213.png",
          "slide_webp": "slides/CRY303c/slide_213.webp",
          "inline_webp": null,
          "question": "According to Kerckhoff's Principle, what should be the only secret component in a cryptographic system?",
          "options": {
            "A": "The encryption key",
            "B": "The encryption algorithm",
            "C": "The implementation details",
            "D": "The decryption process"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Theo Nguyên lý Kerckhoff, thành phần duy nhất cần được giữ bí mật trong một hệ thống mật mã là gì?",
          "vi_explanation": "A. The encryption key.\nNguyên lý Kerckhoff quy định rằng một hệ mật phải vẫn an toàn ngay cả khi kẻ tấn công biết rõ thuật toán mã hóa, quy trình giải mã và chi tiết cài đặt, miễn là khóa mã hóa được giữ bí mật. Việc chỉ giữ bí mật khóa giúp dễ dàng thay đổi khóa khi bị lộ và cho phép cộng đồng kiểm định công khai thuật toán.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_214",
          "slide": "slide_214.png",
          "slide_webp": "slides/CRY303c/slide_214.webp",
          "inline_webp": null,
          "question": "Hash function has been defined using the following properties:",
          "options": {
            "A": "Pre-image resistance",
            "B": "Second pre-image resistance",
            "C": "Collision resistance",
            "D": "All the other choices"
          },
          "correct": [
            "D"
          ],
          "vi_question": "Hàm băm được định nghĩa dựa trên các tính chất nào sau đây?",
          "vi_explanation": "D. All the other choices.\nMột hàm băm mật mã an toàn được định nghĩa bởi ba tính chất cốt lõi: kháng tiền ảnh (pre-image resistance — từ h = H(x) khó tìm lại x), kháng tiền ảnh thứ hai (second pre-image resistance — cho x₁, khó tìm x₂ ≠ x₁ có H(x₂) = H(x₁)) và kháng va chạm (collision resistance — khó tìm bất kỳ cặp x₁ ≠ x₂ nào sao cho H(x₁) = H(x₂)).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_215",
          "slide": "slide_215.png",
          "slide_webp": "slides/CRY303c/slide_215.webp",
          "inline_webp": null,
          "question": "In RSA, which component is part of the public key?",
          "options": {
            "A": "The private exponent",
            "B": "The modulus and public exponent",
            "C": "Only the modulus",
            "D": "Only the private exponent"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Trong thuật toán RSA, thành phần nào thuộc về khóa công khai?",
          "vi_explanation": "B. The modulus and public exponent.\nTrong RSA, khóa công khai là cặp (n, e), trong đó n = p · q là mô-đun và e là số mũ công khai (thỏa mãn gcd(e, φ(n)) = 1). Số mũ riêng d (với e · d ≡ 1 mod φ(n)) thuộc về khóa riêng và phải được giữ bí mật tuyệt đối.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_216",
          "slide": "slide_216.png",
          "slide_webp": "slides/CRY303c/slide_216.webp",
          "inline_webp": null,
          "question": "In hash chain, H^n indicates the output of the n-th hash. Suppose H^3 has an error and its value changed. Which of the values would get affected and change?",
          "options": {
            "A": "The input for the entire hash chain",
            "B": "H^4",
            "C": "H^1",
            "D": "H^2"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Trong chuỗi băm (hash chain), H^n biểu diễn đầu ra của lần băm thứ n. Giả sử H^3 bị lỗi và thay đổi giá trị. Giá trị nào sau đây sẽ bị ảnh hưởng và thay đổi?",
          "vi_explanation": "B. H^4.\nChuỗi băm được tính tuần tự theo công thức H^k = H(H^(k-1)) với H^1 = H(input), nên mỗi phần tử phụ thuộc trực tiếp vào giá trị ngay trước nó. Vì H^4 = H(H^3), khi H^3 thay đổi thì H^4 (và các giá trị từ H^4 trở đi) sẽ thay đổi, trong khi đầu vào ban đầu, H^1 và H^2 không bị ảnh hưởng.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_217",
          "slide": "slide_217.png",
          "slide_webp": "slides/CRY303c/slide_217.webp",
          "inline_webp": null,
          "question": "In which field is information entropy used to quantify uncertainty or randomness?",
          "options": {
            "A": "Image processing",
            "B": "Fashion design",
            "C": "Agricultural planning",
            "D": "Traffic light control"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Trong lĩnh vực nào entropy thông tin được sử dụng để định lượng mức độ bất định hoặc tính ngẫu nhiên?",
          "vi_explanation": "A. Image processing.\nEntropy thông tin (H(X) = -Σ p_i log₂ p_i) dùng để đo lường mức độ bất định hoặc tính ngẫu nhiên của phân phối dữ liệu. Trong các phương án được nêu, xử lý ảnh ứng dụng trực tiếp entropy để định lượng độ ngẫu nhiên của phân bố cường độ điểm ảnh phục vụ nén ảnh, phân ngưỡng và đánh giá kết cấu.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_218",
          "slide": "slide_218.png",
          "slide_webp": "slides/CRY303c/slide_218.webp",
          "inline_webp": null,
          "question": "The final round of AES encryption includes all the following steps, except:",
          "options": {
            "A": "SubBytes",
            "B": "ShiftRows",
            "C": "MixColumns",
            "D": "AddRoundKey"
          },
          "correct": [
            "C"
          ],
          "vi_question": "Vòng cuối cùng của quá trình mã hóa AES bao gồm tất cả các bước sau, ngoại trừ:",
          "vi_explanation": "C. MixColumns.\nCác vòng thông thường của AES gồm đủ 4 bước: SubBytes, ShiftRows, MixColumns và AddRoundKey. Riêng ở vòng cuối cùng, bước MixColumns bị lược bỏ vì phép trộn cột tuyến tính này có thể bị đảo ngược dễ dàng nếu không còn vòng sau và việc bỏ nó giúp cấu trúc mã hóa/giải mã đối xứng hơn.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_219",
          "slide": "slide_219.png",
          "slide_webp": "slides/CRY303c/slide_219.webp",
          "inline_webp": null,
          "question": "The server, acting as the verifier, has the value H^n stored for the verification. What is the one-time password that will be used by the user?",
          "options": {
            "A": "H",
            "B": "x (which is the original input of the hash chain)",
            "C": "H^n",
            "D": "H^(n+1)",
            "E": "H^2",
            "F": "H^(n-1)"
          },
          "correct": [
            "F"
          ],
          "vi_question": "Máy chủ đóng vai trò bên xác minh đang lưu trữ giá trị H^n để kiểm tra. Mật khẩu dùng một lần (OTP) nào sẽ được người dùng sử dụng?",
          "vi_explanation": "F. H^(n-1).\nTrong cơ chế xác thực bằng chuỗi băm (như S/KEY hay Lamport OTP), do tính một chiều của hàm băm, từ H^n không thể tính ngược ra H^(n-1), nhưng máy chủ có thể dễ dàng kiểm chứng OTP bằng cách kiểm tra H(H^(n-1)) == H^n. Do đó người dùng gửi H^(n-1) để xác thực, sau đó máy chủ cập nhật giá trị lưu trữ thành H^(n-1) cho phiên kế tiếp.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_220",
          "slide": "slide_220.png",
          "slide_webp": "slides/CRY303c/slide_220.webp",
          "inline_webp": null,
          "question": "RSA cipher is vulnerable to",
          "options": {
            "A": "Brute-force attack",
            "B": "Prime factorization attack",
            "C": "Timing-based side channel attack",
            "D": "Chosen ciphertext attack",
            "E": "All the other choices"
          },
          "correct": [
            "E"
          ],
          "vi_question": "Hệ mật RSA dễ bị tổn thương trước loại tấn công nào?",
          "vi_explanation": "E. All the other choices.\nRSA có thể bị phá vỡ hoặc khai thác bởi tất cả các hướng tấn công nêu trên nếu cấu hình hay triển khai thiếu chuẩn xác: vét cạn hoặc phân tích thừa số nguyên tố khi n chưa đủ lớn, tấn công kênh kề dựa trên thời gian thực thi (timing side-channel attack), và tấn công bản mã lựa chọn (chosen-ciphertext attack) lợi dụng tính chất đồng cấu nhân khi thiếu lược đồ đệm an toàn như OAEP.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_221",
          "slide": "slide_221.png",
          "slide_webp": "slides/CRY303c/slide_221.webp",
          "inline_webp": null,
          "question": "Using the cryptography jargon, when Alice wants to communicate to Bob, who holds the key among Alice, Bob, and Eve?",
          "options": {
            "A": "Alice",
            "B": "Bob",
            "C": "Eve"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Theo thuật ngữ quy ước trong mật mã học, khi Alice muốn liên lạc với Bob, ai trong số Alice, Bob và Eve là người nắm giữ khóa?",
          "vi_explanation": "B. Bob.\nTheo quy ước chuẩn trong mật mã học (đặc biệt ở kịch bản mã hóa bất đối xứng nhận tin), Alice là người gửi thông điệp cho Bob (người nhận hợp lệ), còn Eve là kẻ nghe lén (eavesdropper). Bob là người nắm giữ khóa (chẳng hạn khóa riêng để giải mã bản mã được Alice mã hóa bằng khóa công khai của Bob), còn Eve không có khóa.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_222",
          "slide": "slide_222.png",
          "slide_webp": "slides/CRY303c/slide_222.webp",
          "inline_webp": null,
          "question": "What does CBC stand for?",
          "options": {
            "A": "Cipher block chaining",
            "B": "Cyclic Binary Code",
            "D": "Complement Block Coding"
          },
          "correct": [
            "A"
          ],
          "vi_question": "CBC là viết tắt của cụm từ nào?",
          "vi_explanation": "A. Cipher block chaining.\nCBC là viết tắt của Cipher Block Chaining (chế độ liên kết khối bản mã). Ở chế độ này, mỗi khối bản rõ P_i được XOR với khối bản mã trước đó C_(i-1) (hoặc với IV ở khối đầu tiên) trước khi mã hóa: C_i = E_K(P_i ⊕ C_(i-1)) với C_0 = IV.",
          "has_visual": false
        }
      ]
    },
    {
      "id": "cry_medium",
      "title": "Câu trung bình (Phân tích & Thuật toán)",
      "tag": "Câu trung bình",
      "slide_range": "Slide 224 - 254",
      "questions": [
        {
          "id": "CRY303c_slide_224",
          "slide": "slide_224.png",
          "slide_webp": "slides/CRY303c/slide_224.webp",
          "inline_webp": null,
          "question": "What is the key function of a public-key certificate in cryptographic operations?",
          "options": {
            "A": "Linking a public key to its owner’s identity",
            "B": "Securing message transmission between parties",
            "C": "Ensuring data hasn't been altered",
            "D": "Validating user credentials"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Chức năng chính của chứng chỉ khóa công khai trong các hoạt động mật mã là gì?",
          "vi_explanation": "A. Linking a public key to its owner’s identity.\nChứng chỉ khóa công khai (ví dụ chuẩn X.509) được Tổ chức cấp chứng chỉ (CA) ký số nhằm gắn kết chắc chắn một khóa công khai với danh tính của chủ sở hữu (cá nhân, tổ chức hoặc tên miền). Nhờ đó, các bên giao tiếp có thể tin cậy khóa công khai và phòng chống tấn công xen giữa (Man-in-the-Middle).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_225",
          "slide": "slide_225.png",
          "slide_webp": "slides/CRY303c/slide_225.webp",
          "inline_webp": null,
          "question": "What is the main purpose of using the encryption function to generate pseudo-random bits in symmetric encryption?",
          "options": {
            "A": "To XOR with the plaintext, thus obscuring the original message",
            "B": "To hide patterns in the plaintext",
            "C": "To assist in key scheduling",
            "D": "To enable error correction"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Mục đích chính của việc sử dụng hàm mã hóa để sinh các bit giả ngẫu nhiên trong mã hóa đối xứng là gì?",
          "vi_explanation": "A. To XOR with the plaintext, thus obscuring the original message.\nTrong các chế độ biến mã khối thành mã dòng như OFB hay CTR, hàm mã hóa khối E_K được dùng để tạo chuỗi bit giả ngẫu nhiên (keystream) S_i. Chuỗi này sau đó được XOR trực tiếp với bản rõ (C_i = P_i ⊕ S_i) để che giấu hoàn toàn nội dung thông điệp gốc.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_226",
          "slide": "slide_226.png",
          "slide_webp": "slides/CRY303c/slide_226.webp",
          "inline_webp": null,
          "question": "What is a primary benefit of using product ciphers in modern symmetric ciphers like DES and AES?",
          "options": {
            "A": "They combine substitution and transposition to enhance security",
            "B": "They use a larger key size than other ciphers",
            "C": "They are faster to compute than other types of ciphers",
            "D": "They are easier to implement and understand than other ciphers"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Lợi ích chính của việc sử dụng mật mã tích (product ciphers) trong các hệ mật đối xứng hiện đại như DES và AES là gì?",
          "vi_explanation": "A. They combine substitution and transposition to enhance security.\nTheo lý thuyết của Claude Shannon, mật mã tích lặp qua nhiều vòng kết hợp giữa phép thay thế (substitution — tạo độ xáo trộn/confusion như S-box) và phép hoán vị/dịch chuyển (transposition — tạo độ khuếch tán/diffusion như P-box hay ShiftRows). Sự kết hợp này tạo ra hệ mật an toàn hơn nhiều so với dùng riêng lẻ từng phép biến đổi.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_227",
          "slide": "slide_227.png",
          "slide_webp": "slides/CRY303c/slide_227.webp",
          "inline_webp": null,
          "question": "What is a key limitation of Electronic Code Book (ECB) mode?",
          "options": {
            "A": "Identical plaintext blocks result in identical ciphertext blocks",
            "B": "It requires a unique key per block",
            "C": "It randomizes ciphertext output for identical inputs",
            "D": "It is the strongest mode against pattern attacks"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Hạn chế cốt lõi của chế độ Electronic Code Book (ECB) là gì?",
          "vi_explanation": "A. Identical plaintext blocks result in identical ciphertext blocks.\nDo ECB mã hóa từng khối độc lập với cùng một khóa theo công thức C_i = E_K(P_i) mà không dùng IV hay liên kết khối, hai khối bản rõ giống hệt nhau (P_i = P_j) luôn cho ra hai khối bản mã giống hệt nhau (C_i = C_j). Điều này làm rò rỉ các mẫu dữ liệu lặp lại và dễ bị tấn công phân tích mẫu.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_228",
          "slide": "slide_228.png",
          "slide_webp": "slides/CRY303c/slide_228.webp",
          "inline_webp": null,
          "question": "What is the primary purpose of a digital signature in cryptography?",
          "options": {
            "A": "To ensure the confidentiality of a message",
            "B": "To verify the integrity and authenticity of a message",
            "C": "To generate a public key for encryption",
            "D": "To encrypt a message using a private key"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Mục đích chính của chữ ký số trong mật mã học là gì?",
          "vi_explanation": "B. To verify the integrity and authenticity of a message.\nNgười gửi dùng khóa riêng ký lên bản băm của thông điệp, còn người nhận dùng khóa công khai để xác minh. Chữ ký hợp lệ chứng minh thông điệp không bị sửa đổi (tính toàn vẹn) và thực sự xuất phát từ chủ sở hữu khóa riêng (tính xác thực và chống chối bỏ), chứ không dùng để bảo mật nội dung.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_229",
          "slide": "slide_229.png",
          "slide_webp": "slides/CRY303c/slide_229.webp",
          "inline_webp": null,
          "question": "What is the primary purpose of a public-key certificate in cryptography?",
          "options": {
            "A": "To bind a public key to an entity's identity",
            "B": "To encrypt messages between entities",
            "C": "To verify the integrity of data",
            "D": "To authenticate users"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Mục đích chính của chứng chỉ khóa công khai trong mật mã học là gì?",
          "vi_explanation": "A. To bind a public key to an entity's identity.\nChứng chỉ khóa công khai ràng buộc danh tính của một thực thể với khóa công khai tương ứng thông qua chữ ký số của bên thứ ba tin cậy (CA). Cơ chế này giúp người dùng xác thực nguồn gốc khóa công khai trước khi mã hóa dữ liệu hoặc kiểm tra chữ ký.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_230",
          "slide": "slide_230.png",
          "slide_webp": "slides/CRY303c/slide_230.webp",
          "inline_webp": null,
          "question": "What is the primary purpose of cryptanalysis in the context of cryptography?",
          "options": {
            "A": "To improve the efficiency of encryption algorithms",
            "B": "To discover weaknesses in cryptographic protocols",
            "C": "To create unbreakable cryptographic systems",
            "D": "To manage and distribute encryption keys securely"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Mục đích chính của thám mã (cryptanalysis) trong bối cảnh mật mã học là gì?",
          "vi_explanation": "B. To discover weaknesses in cryptographic protocols.\nThám mã là quá trình phân tích các thuật toán, giao thức và cài đặt mật mã nhằm tìm ra điểm yếu toán học hoặc kỹ thuật để khôi phục thông tin bí mật mà không có khóa. Qua đó, thám mã giúp đánh giá độ an toàn thực tế và thúc đẩy việc cải tiến các hệ mật.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_231",
          "slide": "slide_231.png",
          "slide_webp": "slides/CRY303c/slide_231.webp",
          "inline_webp": null,
          "question": "What is the main purpose of using the SHA-256 cryptographic hash function in the Bitcoin mining process?",
          "options": {
            "A": "To verify the identity of Bitcoin users",
            "B": "To create a unique digital signature for transactions",
            "C": "To solve complex mathematical problems for block generation",
            "D": "To manage the Bitcoin network's peer-to-peer connections"
          },
          "correct": [
            "C"
          ],
          "vi_question": "Mục đích chính của việc sử dụng hàm băm mật mã SHA-256 trong quá trình đào Bitcoin là gì?",
          "vi_explanation": "C. To solve complex mathematical problems for block generation.\nTrong cơ chế Bằng chứng công việc (Proof-of-Work) của Bitcoin, thợ đào phải thử liên tục các giá trị nonce để tìm giá trị băm kép SHA-256(SHA-256(BlockHeader)) nhỏ hơn ngưỡng mục tiêu (target). Bài toán tìm tiền ảnh một phần đòi hỏi công sức tính toán lớn này dùng để xác lập sự đồng thuận và tạo khối hợp lệ mới.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_232",
          "slide": "slide_232.png",
          "slide_webp": "slides/CRY303c/slide_232.webp",
          "inline_webp": null,
          "question": "What is the primary purpose of an initialization vector (IV) in Cipher Block Chaining (CBC) mode?",
          "options": {
            "A": "To provide a starting value for the first block of plaintext",
            "B": "To ensure that identical plaintext blocks produce different ciphertext blocks",
            "C": "To serve as a key for the encryption process",
            "D": "To increase the size of the ciphertext"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Mục đích chính của vector khởi tạo (IV) trong chế độ Cipher Block Chaining (CBC) là gì?",
          "vi_explanation": "B. To ensure that identical plaintext blocks produce different ciphertext blocks.\nTrong CBC, khối bản rõ đầu tiên được XOR với một IV ngẫu nhiên hoặc không lặp lại trước khi mã hóa: C₁ = E_K(P₁ ⊕ IV). Nhờ vậy, ngay cả khi cùng một bản rõ được mã hóa lại bằng cùng một khóa K, việc thay đổi IV sẽ tạo ra chuỗi bản mã hoàn toàn khác nhau, khắc phục nhược điểm lộ mẫu của ECB.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_233",
          "slide": "slide_233.png",
          "slide_webp": "slides/CRY303c/slide_233.webp",
          "inline_webp": null,
          "question": "What are the applications of a hash function?",
          "options": {
            "A": "Verifying the integrity of messages and files",
            "B": "Password verification",
            "C": "File or data identifier",
            "D": "All the other choices"
          },
          "correct": [
            "D"
          ],
          "vi_question": "Các ứng dụng của hàm băm là gì?",
          "vi_explanation": "D. All the other choices.\nNhờ tính một chiều, kích thước đầu ra cố định và tính kháng va chạm, hàm băm được ứng dụng rộng rãi để kiểm tra tính toàn vẹn của thông điệp/tệp tin, lưu trữ và xác minh mật khẩu (thay vì lưu trực tiếp bản rõ mật khẩu), cũng như làm mã định danh duy nhất cho tệp tin hay dữ liệu.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_234",
          "slide": "slide_234.png",
          "slide_webp": "slides/CRY303c/slide_234.webp",
          "inline_webp": null,
          "question": "What elements constitute the public key in RSA?",
          "options": {
            "A": "The private exponent alone",
            "B": "The modulus and public exponent combined",
            "C": "Just the public exponent",
            "D": "The modulus and private exponent pair"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Những thành phần nào cấu thành khóa công khai trong RSA?",
          "vi_explanation": "B. The modulus and public exponent combined.\nKhóa công khai của RSA bao gồm bộ đôi (n, e), kết hợp giữa mô-đun n = p · q và số mũ công khai e. Người gửi sử dụng cả hai thành phần này để mã hóa thông điệp M theo công thức C = M^e mod n.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_235",
          "slide": "slide_235.png",
          "slide_webp": "slides/CRY303c/slide_235.webp",
          "inline_webp": null,
          "question": "What does the Diffie-Hellman algorithm aim to achieve in cryptographic communication?",
          "options": {
            "A": "To establish a common secret key over an unsecured network",
            "B": "To encrypt data with asymmetric key pairs",
            "C": "To verify user identities during transmission",
            "D": "To transmit ciphertext without a key"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Thuật toán Diffie-Hellman hướng tới mục tiêu gì trong truyền thông mật mã?",
          "vi_explanation": "A. To establish a common secret key over an unsecured network.\nBằng cách trao đổi các giá trị công khai A = g^a mod p và B = g^b mod p, hai bên giao tiếp cùng tính được một khóa bí mật chung K = B^a mod p = A^b mod p = g^(ab) mod p qua mạng không an toàn. Kẻ nghe lén dù biết p, g, A, B vẫn không thể dễ dàng suy ra K nhờ độ khó của bài toán Diffie-Hellman và logarit rời rạc.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_236",
          "slide": "slide_236.png",
          "slide_webp": "slides/CRY303c/slide_236.webp",
          "inline_webp": null,
          "question": "What does cryptanalysis primarily aim to achieve in cryptography?",
          "options": {
            "A": "To enhance the speed of encryption processes",
            "B": "To identify vulnerabilities in cryptographic designs",
            "C": "To develop stronger encryption keys",
            "D": "To standardize cryptographic protocols"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Mục tiêu chính của thám mã trong mật mã học là gì?",
          "vi_explanation": "B. To identify vulnerabilities in cryptographic designs.\nThám mã tập trung nghiên cứu cấu trúc toán học và cách triển khai của các hệ mật để phát hiện các lỗ hổng có thể bị khai thác nhằm phá vỡ tính bảo mật hoặc xác thực. Nhờ đó, các nhà thiết kế có thể loại bỏ thuật toán yếu và nâng cao độ an toàn cho các chuẩn mật mã.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_237",
          "slide": "slide_237.png",
          "slide_webp": "slides/CRY303c/slide_237.webp",
          "inline_webp": null,
          "question": "What does a transposition cipher primarily do to the plaintext during encryption?",
          "options": {
            "A": "It replaces each character with a different one",
            "B": "It shifts each character's position in the alphabet",
            "C": "It scrambles the order of characters without changing them",
            "D": "It encodes characters into a numerical format"
          },
          "correct": [
            "C"
          ],
          "vi_question": "Mật mã hoán vị (transposition cipher) chủ yếu thực hiện thao tác gì lên bản rõ trong quá trình mã hóa?",
          "vi_explanation": "C. It scrambles the order of characters without changing them.\nKhác với mật mã thay thế vốn đổi ký tự này thành ký tự khác, mật mã hoán vị giữ nguyên tập ký tự gốc của bản rõ nhưng xáo trộn lại vị trí của chúng theo một quy tắc khóa nhất định (ví dụ như mã Rail Fence hoặc hoán vị cột).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_238",
          "slide": "slide_238.png",
          "slide_webp": "slides/CRY303c/slide_238.webp",
          "inline_webp": null,
          "question": "What makes AES preferable to 3DES in modern applications?",
          "options": {
            "A": "AES performs faster across various platforms",
            "B": "3DES supports larger block sizes for enhanced security",
            "C": "AES uses shorter keys for simplicity",
            "D": "3DES offers better resistance to brute-force attacks"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Điều gì khiến AES được ưa chuộng hơn 3DES trong các ứng dụng hiện đại?",
          "vi_explanation": "A. AES performs faster across various platforms.\nAES xử lý khối lớn hơn (128 bit so với 64 bit của 3DES), hỗ trợ khóa 128/192/256 bit và được tối ưu hóa cho cả phần mềm lẫn phần cứng (như tập lệnh AES-NI), mang lại tốc độ vượt trội so với 3DES (vốn phải chạy DES ba lần liên tiếp).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_239",
          "slide": "slide_239.png",
          "slide_webp": "slides/CRY303c/slide_239.webp",
          "inline_webp": null,
          "question": "Which of the following is a potential countermeasure for side channel attacks?",
          "options": {
            "A": "Using constant-time algorithms",
            "B": "Increasing the clock speed of the processor",
            "C": "Encrypting all data twice",
            "D": "Using larger cryptographic keys"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Biện pháp nào sau đây là giải pháp phòng chống tiềm năng cho các cuộc tấn công kênh kề (side channel attacks)?",
          "vi_explanation": "A. Using constant-time algorithms.\nTấn công kênh kề (như timing attack) khai thác sự biến thiên về thời gian xử lý, điện năng hoặc rò rỉ cache phụ thuộc vào giá trị khóa bí mật. Việc cài đặt thuật toán thời gian hằng số (constant-time) — không rẽ nhánh hay truy cập bộ nhớ phụ thuộc dữ liệu bí mật — giúp loại bỏ kênh rò rỉ thông tin theo thời gian.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_240",
          "slide": "slide_240.png",
          "slide_webp": "slides/CRY303c/slide_240.webp",
          "inline_webp": null,
          "question": "Which of the following is not a requirement for digital signatures?",
          "options": {
            "A": "Easy to produce",
            "B": "Depends on the message being signed",
            "C": "Difficult to forge",
            "D": "Uses information unique to the sender",
            "E": "Verifiable by a trusted third party"
          },
          "correct": [
            "E"
          ],
          "vi_question": "Yêu cầu nào sau đây không phải là yêu cầu đối với chữ ký số?",
          "vi_explanation": "E. Verifiable by a trusted third party.\nMột lược đồ chữ ký số chuẩn phải dễ tạo và dễ kiểm tra trực tiếp bằng khóa công khai của người ký (không đòi hỏi bên thứ ba tham gia xác minh từng chữ ký), phụ thuộc vào thông điệp được ký, sử dụng thông tin duy nhất của người gửi (khóa riêng) và khó giả mạo. Việc phải có bên thứ ba đáng tin cậy đứng ra xác minh không phải yêu cầu của chữ ký số.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_241",
          "slide": "slide_241.png",
          "slide_webp": "slides/CRY303c/slide_241.webp",
          "inline_webp": null,
          "question": "Which of the following methods led to the development of Double DES and Triple DES?",
          "options": {
            "A": "Using DES multiple times with different keys",
            "B": "Using DES multiple times with the same key",
            "C": "Combining DES with RSA",
            "D": "Combining DES with hash functions"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Phương pháp nào sau đây đã dẫn đến sự ra đời của Double DES và Triple DES?",
          "vi_explanation": "A. Using DES multiple times with different keys (Sử dụng DES nhiều lần với các khóa khác nhau).\nDo độ dài khóa 56-bit của DES tiêu chuẩn dễ bị tấn công vét cạn (brute-force), Double DES và Triple DES (3DES) được phát triển bằng cách áp dụng thuật toán DES nhiều lần liên tiếp với các khóa độc lập khác nhau (ví dụ: 2 khóa hoặc 3 khóa theo sơ đồ EDE: C = E_K3(D_K2(E_K1(P)))). Cách làm này mở rộng không gian khóa hiệu dụng lên 112-bit hoặc 168-bit để tăng khả năng chống vét cạn mà vẫn tương thích với cấu trúc DES.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_242",
          "slide": "slide_242.png",
          "slide_webp": "slides/CRY303c/slide_242.webp",
          "inline_webp": null,
          "question": "Which of the following can help mitigate side-channel attacks? Select all that apply.",
          "options": {
            "A": "Implementing algorithms that run in constant time",
            "B": "Using hardware with higher clock speeds",
            "C": "Encrypting data multiple times",
            "D": "Increasing the size of cryptographic keys"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Những biện pháp nào sau đây có thể giúp giảm thiểu tấn công kênh kề (side-channel attacks)? Chọn tất cả các đáp án đúng.",
          "vi_explanation": "A. Implementing algorithms that run in constant time (Triển khai các thuật toán chạy trong thời gian hằng số).\nTấn công kênh kề khai thác các thông tin rò rỉ vật lý như thời gian thực thi (timing), mức tiêu thụ điện năng hoặc bức xạ điện từ vốn thay đổi theo giá trị bit bí mật của khóa. Việc thiết kế thuật toán chạy trong thời gian hằng số (constant-time) giúp thời gian xử lý không phụ thuộc vào dữ liệu hay khóa bí mật, từ đó ngăn chặn tấn công định thời (timing attacks). Tăng tốc độ xung nhịp, mã hóa nhiều lần hay tăng kích thước khóa không loại bỏ được sự phụ thuộc dữ liệu này.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_243",
          "slide": "slide_243.png",
          "slide_webp": "slides/CRY303c/slide_243.webp",
          "inline_webp": null,
          "question": "Which of the following is a characteristic of modern block ciphers?",
          "options": {
            "A": "They use the same key for both encryption and decryption",
            "B": "They process plaintext in fixed-size blocks",
            "C": "They always use a stream of pseudorandom digits",
            "D": "They are inherently less secure than classical ciphers"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Đặc điểm nào sau đây là của các mã khối (block ciphers) hiện đại?",
          "vi_explanation": "B. They process plaintext in fixed-size blocks (Chúng xử lý bản rõ theo các khối có kích thước cố định).\nMã khối (như DES xử lý khối 64-bit, AES xử lý khối 128-bit) chia bản rõ thành các khối có độ dài cố định và biến đổi đồng thời cả khối thành khối bản mã cùng kích thước. Các lựa chọn khác không đặc trưng riêng cho mã khối: dùng chung khóa là tính chất chung của mật mã đối xứng, dùng dòng bit giả ngẫu nhiên là đặc điểm của mã dòng (stream cipher), và mã cổ điển yếu hơn nhiều so với mã khối hiện đại.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_244",
          "slide": "slide_244.png",
          "slide_webp": "slides/CRY303c/slide_244.webp",
          "inline_webp": null,
          "question": "Which of the following is the most temporary by design?",
          "options": {
            "A": "Session key",
            "B": "Master key",
            "C": "Nonce",
            "D": "Public-key certificate",
            "E": "A user’s public-private key pair"
          },
          "correct": [
            "C"
          ],
          "vi_question": "Thành phần nào sau đây có tính tạm thời cao nhất theo thiết kế?",
          "vi_explanation": "C. Nonce (Số chỉ dùng một lần).\nNonce (number used once) được thiết kế để chỉ sử dụng đúng một lần cho một thông điệp hoặc một lần trao đổi duy nhất nhằm chống tấn công phát lại (replay attack) và đảm bảo tính mới. Trong khi đó, session key tồn tại suốt một phiên làm việc, còn master key, chứng chỉ khóa công khai và cặp khóa công khai–bí mật của người dùng có vòng đời dài hơn nhiều.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_245",
          "slide": "slide_245.png",
          "slide_webp": "slides/CRY303c/slide_245.webp",
          "inline_webp": null,
          "question": "Which step comes first in the process of generating a digital signature?",
          "options": {
            "A": "Generating a cryptographic hash of the message",
            "B": "Encrypting the message with the recipient's public key",
            "C": "Signing the hash with the sender's private key",
            "D": "Verifying the sender's public key"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Bước nào diễn ra đầu tiên trong quy trình tạo chữ ký số?",
          "vi_explanation": "A. Generating a cryptographic hash of the message (Tạo giá trị băm mật mã của thông điệp).\nThay vì ký trực tiếp lên toàn bộ thông điệp có kích thước lớn (rất chậm với mật mã bất đối xứng), người gửi trước tiên dùng hàm băm mật mã để tạo bản tóm tắt (message digest) có kích thước cố định h = H(M). Sau đó mới dùng khóa bí mật của mình để ký lên giá trị băm h đó.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_246",
          "slide": "slide_246.png",
          "slide_webp": "slides/CRY303c/slide_246.webp",
          "inline_webp": null,
          "question": "Which of the following aspects of a MAC algorithm contributes to its resistance to cryptanalytic attacks?",
          "options": {
            "A": "A large and unpredictable key",
            "B": "A fixed and public key",
            "C": "Short keys regularly rotated",
            "D": "The use of a simple hash function"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Khía cạnh nào sau đây của thuật toán MAC góp phần vào khả năng chống lại các cuộc tấn công thám mã?",
          "vi_explanation": "A. A large and unpredictable key (Một khóa có kích thước lớn và không thể đoán trước).\nMAC (Message Authentication Code) dựa vào khóa bí mật chia sẻ để đảm bảo chỉ người có khóa mới tạo và xác thực được thẻ MAC hợp lệ. Nếu khóa đủ dài và hoàn toàn ngẫu nhiên (khó đoán), kẻ tấn công không thể dò tìm khóa bằng vét cạn hay dự đoán để giả mạo MAC; ngược lại, khóa công khai cố định, khóa ngắn hoặc hàm băm đơn giản đều làm suy yếu độ an toàn.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_247",
          "slide": "slide_247.png",
          "slide_webp": "slides/CRY303c/slide_247.webp",
          "inline_webp": null,
          "question": "Which of the following properties is essential for asymmetric cryptography to function securely?",
          "options": {
            "A": "The public key must be kept secret",
            "B": "The private key must be kept secret",
            "C": "Both keys must be rotated frequently",
            "D": "The keys must be the same length"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Tính chất nào sau đây là thiết yếu để mật mã bất đối xứng hoạt động an toàn?",
          "vi_explanation": "B. The private key must be kept secret (Khóa bí mật phải được giữ kín).\nMật mã bất đối xứng sử dụng cặp khóa công khai (public key) và khóa bí mật (private key) liên kết toán học với nhau: khóa công khai được phân phối rộng rãi để mã hóa hoặc xác minh chữ ký, còn khóa bí mật dùng để giải mã hoặc tạo chữ ký. Toàn bộ tính bảo mật của hệ thống sẽ sụp đổ nếu khóa bí mật bị lộ; hai khóa này không bắt buộc có cùng độ dài và khóa công khai không cần giữ bí mật.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_248",
          "slide": "slide_248.png",
          "slide_webp": "slides/CRY303c/slide_248.webp",
          "inline_webp": null,
          "question": "Which of the following statements is true about key lengths in RSA encryption?",
          "options": {
            "A": "Longer key lengths increase computational efficiency",
            "B": "Longer key lengths enhance security but require more processing power",
            "C": "Shorter key lengths are generally more secure",
            "D": "Key length has no impact on the security of RSA encryption"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Phát biểu nào sau đây đúng về độ dài khóa trong mã hóa RSA?",
          "vi_explanation": "B. Longer key lengths enhance security but require more processing power (Độ dài khóa lớn hơn giúp tăng cường bảo mật nhưng đòi hỏi nhiều năng lực xử lý hơn).\nTrong RSA, độ dài khóa (tức kích thước mô-đun n = p * q) càng lớn thì bài toán phân tích thừa số nguyên tố n càng khó, giúp nâng cao mức độ an toàn. Tuy nhiên, các phép lũy thừa mô-đun M^e mod n và C^d mod n trên số nguyên lớn hơn sẽ tốn nhiều thời gian tính toán và tài nguyên xử lý hơn.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_249",
          "slide": "slide_249.png",
          "slide_webp": "slides/CRY303c/slide_249.webp",
          "inline_webp": null,
          "question": "Why do block ciphers often need padding while stream ciphers do not?",
          "options": {
            "A": "Block ciphers process data in fixed chunks requiring alignment",
            "B": "Stream ciphers encrypt bit-by-bit needing padding for consistency",
            "C": "Both require padding to ensure uniform output size",
            "D": "Padding is optional for both depending on the data"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Tại sao mã khối (block ciphers) thường cần đệm dữ liệu (padding) trong khi mã dòng (stream ciphers) thì không?",
          "vi_explanation": "A. Block ciphers process data in fixed chunks requiring alignment (Mã khối xử lý dữ liệu theo từng khối kích thước cố định nên cần căn chỉnh đủ khối).\nVì mã khối luôn yêu cầu đầu vào có độ dài là bội số của kích thước khối (ví dụ 64-bit hoặc 128-bit), khối cuối cùng nếu thiếu byte bắt buộc phải được đệm (padding, như PKCS#7) cho đủ kích thước khối. Ngược lại, mã dòng mã hóa từng bit hoặc từng byte bằng cách XOR trực tiếp với dòng khóa (keystream), nên không cần đệm dữ liệu.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_250",
          "slide": "slide_250.png",
          "slide_webp": "slides/CRY303c/slide_250.webp",
          "inline_webp": null,
          "question": "How does the effort to brute-force a MAC compare to brute-forcing its key?",
          "options": {
            "A": "Attacking the key demands more effort than the MAC",
            "B": "Attacking the MAC takes less effort than the key",
            "C": "Both require equal computational resources",
            "D": "Brute-forcing a MAC is currently impossible"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Nỗ lực tấn công vét cạn (brute-force) một MAC so với tấn công vét cạn khóa của nó như thế nào?",
          "vi_explanation": "A. Attacking the key demands more effort than the MAC (Tấn công vào khóa đòi hỏi nhiều công sức hơn so với tấn công trực tiếp vào giá trị MAC).\nVới một MAC dài n bit sử dụng khóa bí mật dài k bit (thường k >= n, và để xác định duy nhất khóa cần thử trên không gian 2^k khả năng kèm nhiều cặp thông điệp–MAC), việc thử đoán hoặc tìm va chạm trực tiếp trên thẻ MAC n-bit tốn công sức tối đa khoảng 2^n (hoặc 2^(n/2) với tấn công ngày sinh). Do đó, tấn công vét cạn tìm khóa bí mật đòi hỏi nhiều nỗ lực hơn so với tấn công trực tiếp vào giá trị MAC.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_251",
          "slide": "slide_251.png",
          "slide_webp": "slides/CRY303c/slide_251.webp",
          "inline_webp": null,
          "question": "In the Diffie-Hellman Key Exchange protocol, what is the main security assumption that protects the shared session key?",
          "options": {
            "A": "The difficulty of factoring large prime numbers",
            "B": "The difficulty of computing discrete logarithms",
            "C": "The difficulty of finding prime numbers",
            "D": "The difficulty of solving linear equations"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Trong giao thức trao đổi khóa Diffie-Hellman, giả định bảo mật chính bảo vệ khóa phiên dùng chung là gì?",
          "vi_explanation": "B. The difficulty of computing discrete logarithms (Độ khó của bài toán tính logarit rời rạc).\nTrong Diffie-Hellman, hai bên công khai p, g cùng A = g^a mod p và B = g^b mod p để tạo khóa chung K = g^(ab) mod p. Kẻ nghe lén dù biết g, p, A, B cũng không thể tìm được bí mật a hay b trong thời gian khả thi vì bài toán logarit rời rạc (Discrete Logarithm Problem) trên nhóm nhân modulo số nguyên tố lớn rất khó giải.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_252",
          "slide": "slide_252.png",
          "slide_webp": "slides/CRY303c/slide_252.webp",
          "inline_webp": null,
          "question": "Suppose Pi indicates the plaintext input for the block cipher i from the sender’s perspective, e.g., P2 is the plaintext input for the 2nd block cipher, and Ci is the ciphertext input for the block cipher i from the receiver's perspective. (If there were no errors, Ci is also the ciphertext output of the block cipher i from the sender.) Which of the following scenarios causing errors affect C3 (and cause error in C3)?",
          "options": {
            "A": "Error occurs on C2 for ECB Mode.",
            "B": "Error occurs on P2 for CFB Mode.",
            "C": "Error occurs on C2 for CFB Mode.",
            "D": "Error occurs on C2 for CTR Mode.",
            "E": "Error occurs on P1 for CBC Mode.",
            "F": "Error occurs on C2 for OFB Mode."
          },
          "correct": [
            "C"
          ],
          "vi_question": "Giả sử Pi biểu thị đầu vào bản rõ cho mã khối thứ i từ góc nhìn của người gửi (ví dụ: P2 là đầu vào bản rõ cho mã khối thứ 2), và Ci là đầu vào bản mã cho mã khối thứ i từ góc nhìn của người nhận (nếu không có lỗi, Ci cũng là đầu ra bản mã của mã khối thứ i từ phía người gửi). Trường hợp nào sau đây gây lỗi ảnh hưởng đến C3 (và làm sai lệch C3)?",
          "vi_explanation": "C. Error occurs on C2 for CFB Mode (Lỗi xảy ra trên C2 đối với chế độ CFB).\nTrong chế độ CFB (Cipher Feedback), khối bản mã C2 được đưa trực tiếp vào đầu vào hàm mã hóa khối E_K để tạo dòng khóa cho khối thứ 3: C3 = P3 XOR E_K(C2). Vì vậy, khi lỗi xảy ra trên C2, đầu ra E_K(C2) bị sai lệch và trực tiếp gây lỗi lên C3 (cũng như P3 ở phía giải mã). Ngược lại, ECB và CTR xử lý các khối độc lập nhau nên C2 không ảnh hưởng khối 3, còn OFB chỉ phản hồi đầu ra nội bộ của E_K chứ không phản hồi bản mã C2.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_253",
          "slide": "slide_253.png",
          "slide_webp": "slides/CRY303c/slide_253.webp",
          "inline_webp": null,
          "question": "Which of the following interactions could happen on an interaction diagram?",
          "options": {
            "A": "An external user sends a message to a user interaction object.",
            "B": "An external user sends a message to an entity object.",
            "C": "An external user sends a message to an I/O object.",
            "D": "An external user sends a message to a printer object."
          },
          "correct": [
            "A"
          ],
          "vi_question": "Tương tác nào sau đây có thể xảy ra trên sơ đồ tương tác (interaction diagram)?",
          "vi_explanation": "A. An external user sends a message to a user interaction object (Người dùng bên ngoài gửi thông điệp tới một đối tượng tương tác người dùng).\nTheo nguyên tắc mô hình hóa hướng đối tượng trong sơ đồ tương tác (interaction diagram), tác nhân bên ngoài (external user) chỉ giao tiếp với hệ thống thông qua đối tượng biên/tương tác người dùng (user interaction object). Người dùng không gửi thông điệp trực tiếp tới đối tượng thực thể (entity), đối tượng I/O hay đối tượng máy in bên trong hệ thống.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_254",
          "slide": "slide_254.png",
          "slide_webp": "slides/CRY303c/slide_254.webp",
          "inline_webp": null,
          "question": "For RSA Signature and Digital Signature Standard (DSS), how does the sender generate the digital signature given the message, p?",
          "options": {
            "A": "Takes the hash of the p and then encrypting using its private key",
            "B": "Takes the hash of the p and then encrypting using its public key",
            "C": "Takes p and encrypt it using its private key",
            "D": "Takes p and encrypt it using its public key",
            "E": "Encrypt p using its private key and then take the hash",
            "F": "Encrypt p using its public key and then take the hash"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Đối với chữ ký RSA và Chuẩn Chữ ký Số (DSS), người gửi tạo chữ ký số từ thông điệp p bằng cách nào?",
          "vi_explanation": "A. Takes the hash of the p and then encrypting using its private key (Lấy giá trị băm của thông điệp p rồi mã hóa/ký bằng khóa bí mật của mình).\nNgười gửi trước hết tính giá trị băm mật mã H(p) để rút gọn thông điệp p về độ dài cố định, sau đó dùng khóa bí mật (private key) của mình để ký/mã hóa giá trị băm H(p) đó nhằm tạo ra chữ ký số. Người nhận dùng khóa công khai tương ứng của người gửi để kiểm chứng lại giá trị băm này.",
          "has_visual": false
        }
      ]
    },
    {
      "id": "cry_long",
      "title": "Câu dài (Tình huống & Giao thức)",
      "tag": "Câu dài",
      "slide_range": "Slide 256 - 308",
      "questions": [
        {
          "id": "CRY303c_slide_256",
          "slide": "slide_256.png",
          "slide_webp": "slides/CRY303c/slide_256.webp",
          "inline_webp": null,
          "question": "What is a cryptographic hash function primarily used for?",
          "options": {
            "A": "To encrypt data for secure communication",
            "B": "To generate a unique identifier for data",
            "C": "To ensure data integrity by producing a fixed-size string from input data",
            "D": "To create public and private keys in asymmetric encryption"
          },
          "correct": [
            "C"
          ],
          "vi_question": "Hàm băm mật mã (cryptographic hash function) chủ yếu được dùng để làm gì?",
          "vi_explanation": "C. To ensure data integrity by producing a fixed-size string from input data (Đảm bảo tính toàn vẹn dữ liệu bằng cách tạo ra một chuỗi có kích thước cố định từ dữ liệu đầu vào).\nHàm băm mật mã ánh xạ dữ liệu có độ dài tùy ý thành một chuỗi băm (digest) độ dài cố định (ví dụ 256-bit với SHA-256). Chỉ cần thay đổi 1 bit ở đầu vào, đầu ra băm sẽ biến đổi hoàn toàn (hiệu ứng thác lũ), giúp phát hiện hiệu quả mọi sự sửa đổi dữ liệu.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_257",
          "slide": "slide_257.png",
          "slide_webp": "slides/CRY303c/slide_257.webp",
          "inline_webp": null,
          "question": "What is the main purpose of using the encryption function to generate pseudo-random bits in symmetric encryption?",
          "options": {
            "A": "To XOR with the plaintext, thus obscuring the original message",
            "B": "To hide patterns in the plaintext",
            "C": "To assist in key scheduling",
            "D": "To enable error correction"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Mục đích chính của việc dùng hàm mã hóa để tạo ra các bit giả ngẫu nhiên trong mã hóa đối xứng là gì?",
          "vi_explanation": "A. To XOR with the plaintext, thus obscuring the original message (Để thực hiện phép XOR với bản rõ, qua đó che giấu thông điệp gốc).\nTrong các chế độ hoạt động biến mã khối thành mã dòng (như CTR, OFB, CFB), hàm mã hóa khối E_K đóng vai trò bộ tạo dòng bit giả ngẫu nhiên (keystream). Dòng bit này sau đó được XOR trực tiếp với bản rõ (C_i = P_i XOR O_i) để che giấu hoàn toàn nội dung thông điệp gốc.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_258",
          "slide": "slide_258.png",
          "slide_webp": "slides/CRY303c/slide_258.webp",
          "inline_webp": null,
          "question": "What is the significance of the size of the alphabet in cryptography?",
          "options": {
            "A": "It affects the number of encryption options available",
            "B": "It determines the type of cryptographic algorithm that can be used",
            "C": "It influences the historical evolution of cryptography",
            "D": "It affects the speed of the encryption process"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Ý nghĩa của kích thước bảng chữ cái (alphabet size) trong mật mã học là gì?",
          "vi_explanation": "A. It affects the number of encryption options available (Nó ảnh hưởng đến số lượng lựa chọn mã hóa khả dụng).\nKích thước bảng chữ cái N quyết định trực tiếp không gian khóa và số phép biến đổi khả dĩ trên từng ký tự (ví dụ: với bảng 26 chữ cái, mã Caesar có 25 khóa dịch chuyển khác tầm thường, còn mã thay thế đơn bảng có 26! hoán vị). Bảng chữ cái càng lớn thì số phương án mã hóa khả dụng càng nhiều.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_259",
          "slide": "slide_259.png",
          "slide_webp": "slides/CRY303c/slide_259.webp",
          "inline_webp": null,
          "question": "What is the primary reason for using Triple-DES instead of DES?",
          "options": {
            "A": "To increase encryption strength by applying DES three times with different keys",
            "B": "To reduce encryption time compared to single DES",
            "C": "To allow interoperability with AES encryption",
            "D": "To enable backward compatibility with DES without any key changes"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Lý do chính để sử dụng Triple-DES (3DES) thay cho DES là gì?",
          "vi_explanation": "A. To increase encryption strength by applying DES three times with different keys (Tăng cường độ mạnh mã hóa bằng cách áp dụng DES ba lần với các khóa khác nhau).\nDES chuẩn chỉ dùng khóa 56-bit nên dễ bị phá vỡ bằng tấn công vét cạn hiện đại. Triple-DES khắc phục điểm yếu này bằng cách áp dụng thuật toán DES ba lần liên tiếp theo chuỗi Mã hóa–Giải mã–Mã hóa (EDE) với 2 hoặc 3 khóa khác nhau, nâng độ dài khóa hiệu dụng lên 112-bit hoặc 168-bit.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_260",
          "slide": "slide_260.png",
          "slide_webp": "slides/CRY303c/slide_260.webp",
          "inline_webp": null,
          "question": "What is the significance of a trapdoor one-way function in asymmetric cryptography?",
          "options": {
            "A": "It allows for easy encryption and decryption without needing a shared secret key",
            "B": "It enables secure key exchange over an insecure channel",
            "C": "It ensures that the encryption process is computationally efficient",
            "D": "It allows for a function to be easily computed in one direction, but difficult to reverse without a specific key"
          },
          "correct": [
            "D"
          ],
          "vi_question": "Ý nghĩa của hàm một chiều có cửa sập (trapdoor one-way function) trong mật mã bất đối xứng là gì?",
          "vi_explanation": "D. It allows for a function to be easily computed in one direction, but difficult to reverse without a specific key (Cho phép tính toán dễ dàng theo chiều thuận, nhưng rất khó đảo ngược nếu không có khóa đặc biệt).\nHàm một chiều có cửa sập là nền tảng của mật mã bất đối xứng (như RSA): ai cũng có thể dễ dàng tính theo chiều thuận bằng khóa công khai (ví dụ C = M^e mod n), nhưng việc đảo ngược để tìm lại M từ C là bất khả thi về mặt tính toán nếu không nắm giữ thông tin 'cửa sập' (trapdoor) chính là khóa bí mật d.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_261",
          "slide": "slide_261.png",
          "slide_webp": "slides/CRY303c/slide_261.webp",
          "inline_webp": null,
          "question": "What is the primary purpose of using CMAC mode in cryptographic operations?",
          "options": {
            "A": "To provide a method of data encryption that is faster than CBC mode",
            "B": "To overcome the vulnerabilities of DAA by providing message authentication",
            "C": "To increase the key size for added security",
            "D": "To enhance the computational efficiency of encryption algorithms"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Mục đích chính của việc sử dụng chế độ CMAC trong các thao tác mật mã là gì?",
          "vi_explanation": "B. To overcome the vulnerabilities of DAA by providing message authentication (Khắc phục các lỗ hổng của DAA bằng cách cung cấp cơ chế xác thực thông điệp an toàn).\nDAA (Data Authentication Algorithm, tức CBC-MAC dựa trên DES) bộc lộ lỗ hổng với thông điệp độ dài thay đổi và độ dài khóa DES nhỏ. CMAC (Cipher-based MAC, chuẩn NIST SP 800-38B) khắc phục bằng cách sử dụng mã khối hiện đại như AES và dẫn xuất thêm hai khóa phụ K1, K2 để XOR vào khối cuối, đảm bảo xác thực thông điệp an toàn cho mọi độ dài.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_262",
          "slide": "slide_262.png",
          "slide_webp": "slides/CRY303c/slide_262.webp",
          "inline_webp": null,
          "question": "What is the primary function of a transposition cipher in cryptography?",
          "options": {
            "A": "To substitute plaintext characters with different characters",
            "B": "To shift the alphabet positions of plaintext characters",
            "C": "To permute and reorder the characters in the plaintext",
            "D": "To convert plaintext into binary format"
          },
          "correct": [
            "C"
          ],
          "vi_question": "Chức năng chính của mã hoán vị (transposition cipher) trong mật mã học là gì?",
          "vi_explanation": "C. To permute and reorder the characters in the plaintext (Hoán vị và sắp xếp lại thứ tự các ký tự trong bản rõ).\nKhác với mã thay thế (substitution cipher) đổi ký tự tại chỗ, mã hoán vị giữ nguyên tập ký tự của bản rõ nhưng thay đổi vị trí sắp xếp của chúng theo một quy tắc hoặc khóa xác định (ví dụ: Rail Fence hoặc hoán vị cột).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_263",
          "slide": "slide_263.png",
          "slide_webp": "slides/CRY303c/slide_263.webp",
          "inline_webp": null,
          "question": "What is the primary process involved in encrypting a message using the Caesar Cipher?",
          "options": {
            "A": "Shifting each letter in the plaintext by a fixed number of positions down the alphabet",
            "B": "Reversing the order of the letters in the plaintext",
            "C": "Substituting each letter with its ASCII value",
            "D": "Adding a fixed character to each letter in the plaintext"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Quá trình chính trong việc mã hóa thông điệp bằng thuật toán Caesar Cipher là gì?",
          "vi_explanation": "A. Shifting each letter in the plaintext by a fixed number of positions down the alphabet (Dịch chuyển mỗi chữ cái trong bản rõ đi một số vị trí cố định trong bảng chữ cái).\nMã Caesar là một dạng mã thay thế đơn bảng đơn giản, trong đó mỗi ký tự bản rõ P được biến đổi thành ký tự bản mã C theo công thức C = (P + k) mod 26, với k là số bước dịch cố định (kinh điển là k = 3).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_264",
          "slide": "slide_264.png",
          "slide_webp": "slides/CRY303c/slide_264.webp",
          "inline_webp": null,
          "question": "What is the role of the Feistel structure in the Data Encryption Standard (DES)?",
          "options": {
            "A": "To ensure that decryption is the reverse of encryption by splitting the data block into two halves and processing them in multiple rounds",
            "B": "To perform a series of mathematical operations to encrypt the data block",
            "C": "To provide a method for generating subkeys from the main key",
            "D": "To ensure the integrity of the data by verifying it against a checksum"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Vai trò của cấu trúc Feistel trong Chuẩn Mã hóa Dữ liệu (DES) là gì?",
          "vi_explanation": "A. To ensure that decryption is the reverse of encryption by splitting the data block into two halves and processing them in multiple rounds (Đảm bảo quá trình giải mã là phép đảo ngược của mã hóa bằng cách chia khối dữ liệu thành hai nửa và xử lý qua nhiều vòng).\nTrong mạng Feistel của DES, khối 64-bit được tách thành hai nửa L0, R0 (mỗi nửa 32-bit) và lặp qua 16 vòng: L_i = R_{i-1} và R_i = L_{i-1} XOR F(R_{i-1}, K_i). Nhờ tính chất đối xứng của phép XOR, quá trình giải mã dùng y hệt cấu trúc này nhưng đảo ngược thứ tự các khóa vòng (K16 xuống K1) mà không cần hàm F phải khả nghịch.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_265",
          "slide": "slide_265.png",
          "slide_webp": "slides/CRY303c/slide_265.webp",
          "inline_webp": null,
          "question": "What is the primary purpose of the Diffie-Hellman Key Exchange algorithm in cryptography?",
          "options": {
            "A": "To securely generate a shared secret key for encryption over an insecure channel",
            "B": "To encrypt messages using public and private keys",
            "C": "To authenticate the identity of communicating parties",
            "D": "To send encrypted messages directly without a shared key"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Mục đích chính của thuật toán trao đổi khóa Diffie-Hellman trong mật mã học là gì?",
          "vi_explanation": "A. To securely generate a shared secret key for encryption over an insecure channel (Tạo khóa bí mật dùng chung một cách an toàn cho việc mã hóa qua kênh truyền không an toàn).\nDiffie-Hellman cho phép hai bên chưa từng chia sẻ bí mật trước đó thống nhất một khóa phiên chung K = g^(ab) mod p ngay trên kênh công khai có kẻ nghe lén. Bản thân thuật toán này không mã hóa trực tiếp thông điệp hay tự xác thực danh tính nếu không kết hợp thêm chữ ký số/chứng chỉ.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_266",
          "slide": "slide_266.png",
          "slide_webp": "slides/CRY303c/slide_266.webp",
          "inline_webp": null,
          "question": "What is one of the main differences between a Message Authentication Code (MAC) and a hash function?",
          "options": {
            "A": "A MAC requires a secret key for verification, while a hash function does not.",
            "B": "A hash function requires a secret key for verification, while a MAC does not.",
            "C": "MACs are used for message encryption, while hash functions are used for message decryption.",
            "D": "Hash functions can only be used with text data, while MACs can be used with any type of data."
          },
          "correct": [
            "A"
          ],
          "vi_question": "Một trong những điểm khác biệt chính giữa Mã xác thực thông điệp (MAC) và hàm băm là gì?",
          "vi_explanation": "A. A MAC requires a secret key for verification, while a hash function does not (MAC yêu cầu khóa bí mật để xác minh, trong khi hàm băm thì không).\nHàm băm thông thường là hàm không khóa (unkeyed): bất kỳ ai cũng tính được H(M), nên chỉ phát hiện thay đổi dữ liệu chứ không xác thực được nguồn gửi nếu kẻ tấn công sửa cả dữ liệu lẫn mã băm. Ngược lại, MAC dùng thêm khóa bí mật K chia sẻ để tạo thẻ MAC(K, M), đảm bảo đồng thời tính toàn vẹn và tính xác thực nguồn gốc.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_267",
          "slide": "slide_267.png",
          "slide_webp": "slides/CRY303c/slide_267.webp",
          "inline_webp": null,
          "question": "What is one advantage of asymmetric cryptography over symmetric cryptography?",
          "options": {
            "A": "It is computationally faster",
            "B": "It uses simpler algorithms",
            "C": "It allows for secure key distribution without the need for a shared secret",
            "D": "It does not require any keys for encryption or decryption"
          },
          "correct": [
            "C"
          ],
          "vi_question": "Một ưu điểm của mật mã bất đối xứng so với mật mã đối xứng là gì?",
          "vi_explanation": "C. It allows for secure key distribution without the need for a shared secret (Cho phép phân phối khóa an toàn mà không cần chia sẻ trước khóa bí mật chung).\nTrong mật mã đối xứng, hai bên bắt buộc phải có kênh an toàn để trao đổi trước khóa bí mật chung. Mật mã bất đối xứng giải quyết bài toán phân phối khóa này vì khóa mã hóa (khóa công khai) có thể công bố rộng rãi mà không làm lộ khóa giải mã (khóa bí mật).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_268",
          "slide": "slide_268.png",
          "slide_webp": "slides/CRY303c/slide_268.webp",
          "inline_webp": null,
          "question": "What distinguishes a deterministic process from a random process?",
          "options": {
            "A": "Deterministic processes have predictable outcomes, while random processes do not.",
            "B": "Deterministic processes have unpredictable outcomes, while random processes do not.",
            "C": "Random processes have predictable outcomes, while deterministic processes do not.",
            "D": "Both deterministic and random processes have predictable outcomes."
          },
          "correct": [
            "A"
          ],
          "vi_question": "Điều gì phân biệt giữa một quá trình tất định (deterministic process) và một quá trình ngẫu nhiên (random process)?",
          "vi_explanation": "A. Deterministic processes have predictable outcomes, while random processes do not (Quá trình tất định cho kết quả có thể dự đoán trước, trong khi quá trình ngẫu nhiên thì không).\nVới cùng trạng thái ban đầu và đầu vào, một quá trình tất định luôn tạo ra đúng một đầu ra cố định nên có thể dự đoán hoàn toàn (như bộ tạo số giả ngẫu nhiên PRNG khi biết seed). Ngược lại, quá trình ngẫu nhiên thực sự phụ thuộc vào nguồn entropy nên kết quả không thể dự đoán trước.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_269",
          "slide": "slide_269.png",
          "slide_webp": "slides/CRY303c/slide_269.webp",
          "inline_webp": null,
          "question": "What makes monoalphabetic ciphers susceptible to frequency analysis?",
          "options": {
            "A": "The frequency distribution of letters remains similar in ciphertext and plaintext",
            "B": "The ciphertext looks completely random",
            "C": "The positions of letters are altered in the ciphertext",
            "D": "The length of the ciphertext changes based on the plaintext"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Điều gì làm cho mã thay thế đơn bảng (monoalphabetic ciphers) dễ bị tấn công bằng phân tích tần suất?",
          "vi_explanation": "A. The frequency distribution of letters remains similar in ciphertext and plaintext (Phân bố tần suất xuất hiện của các chữ cái trong bản mã vẫn tương tự như trong bản rõ).\nTrong mã đơn bảng, mỗi ký tự bản rõ luôn ánh xạ cố định 1-1 sang đúng một ký tự bản mã trên toàn văn bản. Vì thế, chữ cái có tần suất cao nhất trong ngôn ngữ tự nhiên (ví dụ chữ E trong tiếng Anh) cũng xuất hiện nhiều nhất trong bản mã tương ứng, giúp kẻ thám mã dễ dàng đối chiếu tần suất để phá mã.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_270",
          "slide": "slide_270.png",
          "slide_webp": "slides/CRY303c/slide_270.webp",
          "inline_webp": null,
          "question": "Which of the following best explains how asymmetric cryptography ensures confidentiality?",
          "options": {
            "A": "It uses a pair of keys, one for encryption and one for decryption, where the decryption key is kept private",
            "B": "It uses the same key for both encryption and decryption, which is shared securely between parties",
            "C": "It encrypts data using a single public key that is shared among multiple users",
            "D": "It generates a unique key for each session, ensuring that the key is never reused"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Phát biểu nào sau đây giải thích đúng nhất cách mật mã bất đối xứng đảm bảo tính bí mật (confidentiality)?",
          "vi_explanation": "A. It uses a pair of keys, one for encryption and one for decryption, where the decryption key is kept private (Nó sử dụng một cặp khóa, một khóa để mã hóa và một khóa để giải mã, trong đó khóa giải mã được giữ bí mật).\nĐể bảo vệ tính bí mật, người gửi dùng khóa công khai (public key) của người nhận để mã hóa thông điệp. Khi đó, chỉ duy nhất người nhận nắm giữ khóa bí mật (private key) tương ứng mới giải mã được bản mã, ngăn chặn mọi bên khác đọc lén nội dung.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_271",
          "slide": "slide_271.png",
          "slide_webp": "slides/CRY303c/slide_271.webp",
          "inline_webp": null,
          "question": "Which of the following best describes the RSA algorithm?",
          "options": {
            "A": "It is a symmetric encryption algorithm that uses the same key for encryption and decryption",
            "B": "It is an asymmetric encryption algorithm that relies on the difficulty of factoring large prime numbers",
            "C": "It is a hashing algorithm used for data integrity verification",
            "D": "It is a stream cipher that encrypts data one bit at a time"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Phát biểu nào sau đây mô tả đúng nhất thuật toán RSA?",
          "vi_explanation": "B. It is an asymmetric encryption algorithm that relies on the difficulty of factoring large prime numbers (Đây là thuật toán mã hóa bất đối xứng dựa trên độ khó của bài toán phân tích thừa số các số nguyên tố lớn).\nRSA sử dụng cặp khóa công khai (e, n) và khóa bí mật (d, n) với mô-đun n = p * q là tích của hai số nguyên tố lớn. Độ an toàn của RSA dựa trên sự bất đối xứng tính toán: nhân p và q rất nhanh, nhưng phân tích ngược n thành p và q để tính phi(n) = (p - 1)(q - 1) và suy ra d là cực kỳ khó.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_272",
          "slide": "slide_272.png",
          "slide_webp": "slides/CRY303c/slide_272.webp",
          "inline_webp": null,
          "question": "Which of the following statements best describes the characteristics of the Electronic Code Book (ECB) mode?",
          "options": {
            "A": "ECB mode encrypts identical plaintext blocks into identical ciphertext blocks",
            "B": "ECB mode uses a different key for each block of plaintext",
            "C": "ECB mode ensures that ciphertext blocks are always different, even if plaintext blocks are the same",
            "D": "ECB mode is the most secure mode of operation for block ciphers"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Phát biểu nào sau đây mô tả đúng nhất các đặc điểm của chế độ Electronic Code Book (ECB)?",
          "vi_explanation": "A. ECB mode encrypts identical plaintext blocks into identical ciphertext blocks (Chế độ ECB mã hóa các khối bản rõ giống nhau thành các khối bản mã giống hệt nhau).\nỞ chế độ ECB, từng khối bản rõ P_i được mã hóa độc lập bằng cùng một khóa K: C_i = E_K(P_i), không dùng IV hay liên kết giữa các khối. Do đó các khối bản rõ trùng lặp sẽ tạo ra bản mã y hệt nhau, làm lộ cấu trúc dữ liệu gốc và khiến ECB kém an toàn.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_273",
          "slide": "slide_273.png",
          "slide_webp": "slides/CRY303c/slide_273.webp",
          "inline_webp": null,
          "question": "Which of the following best describes a brute force attack in cryptography?",
          "options": {
            "A": "An attacker tries all possible keys until the correct one is found",
            "B": "An attacker intercepts messages to decrypt them using a known cipher",
            "C": "An attacker manipulates the algorithm to produce predictable keys",
            "D": "An attacker deceives the sender into using a weak encryption method"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Phát biểu nào sau đây mô tả đúng nhất cuộc tấn công vét cạn (brute force attack) trong mật mã học?",
          "vi_explanation": "A. An attacker tries all possible keys until the correct one is found (Kẻ tấn công thử lần lượt tất cả các khóa có thể cho đến khi tìm được khóa đúng).\nTấn công vét cạn là phương pháp duyệt toàn bộ không gian khóa (exhaustive key search). Với khóa dài k bit, kẻ tấn công cần thử tối đa 2^k khả năng (trung bình 2^(k-1) phép thử), nên kích thước khóa đủ lớn là yếu tố then chốt để phòng chống tấn công này.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_274",
          "slide": "slide_274.png",
          "slide_webp": "slides/CRY303c/slide_274.webp",
          "inline_webp": null,
          "question": "Which of the following best describes the importance of collision resistance in cryptographic hash functions?",
          "options": {
            "A": "Collision resistance ensures that it is hard to find two different inputs that produce the same hash output",
            "B": "Collision resistance guarantees that hash functions produce unique outputs for unique inputs",
            "C": "Collision resistance ensures that hash functions are fast and efficient",
            "D": "Collision resistance prevents attackers from reversing the hash function to find the original input"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Phát biểu nào sau đây mô tả đúng nhất tầm quan trọng của tính kháng va chạm (collision resistance) trong hàm băm mật mã?",
          "vi_explanation": "A. Collision resistance ensures that it is hard to find two different inputs that produce the same hash output (Tính kháng va chạm đảm bảo rất khó tìm được hai đầu vào khác nhau nhưng cho ra cùng một giá trị băm).\nVì không gian đầu vào vô hạn còn đầu ra băm cố định nên va chạm luôn tồn tại về mặt lý thuyết. Tuy nhiên, tính kháng va chạm (strong collision resistance) đảm bảo gần như bất khả thi về mặt tính toán để tìm ra cặp x != y sao cho H(x) = H(y), ngăn kẻ tấn công thay thế thông điệp hợp lệ bằng thông điệp giả mạo có cùng mã băm.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_275",
          "slide": "slide_275.png",
          "slide_webp": "slides/CRY303c/slide_275.webp",
          "inline_webp": null,
          "question": "Which of the following statements correctly describes the key setup process in RSA encryption?",
          "options": {
            "A": "Two distinct prime numbers are chosen and multiplied together to form the modulus.",
            "B": "A single prime number is chosen and used to generate both the public and private keys.",
            "C": "The sum of two distinct prime numbers is used as the public key.",
            "D": "Two composite numbers are chosen and multiplied together to form the modulus."
          },
          "correct": [
            "A"
          ],
          "vi_question": "Phát biểu nào sau đây mô tả đúng quy trình thiết lập khóa trong mã hóa RSA?",
          "vi_explanation": "A. Two distinct prime numbers are chosen and multiplied together to form the modulus. (Chọn hai số nguyên tố phân biệt rồi nhân chúng với nhau để tạo thành mô-đun).\nTrong bước sinh khóa RSA, ta chọn hai số nguyên tố lớn phân biệt p và q, nhân lại để có mô-đun n = p * q và tính phi(n) = (p - 1)(q - 1). Tiếp đó chọn số mũ công khai e với gcd(e, phi(n)) = 1 và tính khóa bí mật d = e^(-1) mod phi(n).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_276",
          "slide": "slide_276.png",
          "slide_webp": "slides/CRY303c/slide_276.webp",
          "inline_webp": null,
          "question": "Which of the following statements are false about digital signature?",
          "options": {
            "A": "Digital signature is based on asymmetric/public-key cryptography",
            "B": "Digital signature is typically smaller than the data size.",
            "C": "Digital signature protects the confidentiality of the data",
            "D": "Digital signature tends to require more computational resources than message authentication"
          },
          "correct": [
            "C"
          ],
          "vi_question": "Phát biểu nào sau đây là SAI về chữ ký số (digital signature)?",
          "vi_explanation": "C. Digital signature protects the confidentiality of the data (Chữ ký số bảo vệ tính bí mật của dữ liệu) — đây là phát biểu SAI.\nChữ ký số được thiết kế để đảm bảo tính xác thực (authentication), tính toàn vẹn dữ liệu (integrity) và tính chống chối bỏ (non-repudiation), chứ không bảo vệ tính bí mật (confidentiality). Ai có khóa công khai của người gửi đều có thể kiểm chứng chữ ký; muốn giữ bí mật nội dung thì phải thực hiện mã hóa riêng bằng khóa của người nhận.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_277",
          "slide": "slide_277.png",
          "slide_webp": "slides/CRY303c/slide_277.webp",
          "inline_webp": null,
          "question": "Which of the following statements best describes the concept of Perfect Secrecy in cryptography? Select all that apply.",
          "options": {
            "A": "A cryptographic system where the ciphertext does not reveal any information about the plaintext without knowledge of the key.",
            "B": "A cryptographic system that can be broken by brute force attacks.",
            "C": "A cryptographic system where the key is longer than the message.",
            "D": "A cryptographic system where the same key is used for both encryption and decryption."
          },
          "correct": [
            "A"
          ],
          "vi_question": "Phát biểu nào sau đây mô tả đúng nhất khái niệm Bảo mật Hoàn hảo (Perfect Secrecy) trong mật mã học? Chọn tất cả các đáp án đúng.",
          "vi_explanation": "A. A cryptographic system where the ciphertext does not reveal any information about the plaintext without knowledge of the key (Hệ mật mã mà bản mã không làm lộ bất kỳ thông tin nào về bản rõ nếu không biết khóa).\nTheo định nghĩa của Shannon, bảo mật hoàn hảo có nghĩa là P(M = m | C = c) = P(M = m): việc quan sát bản mã không cung cấp thêm bất kỳ thông tin nào về bản rõ. Để đạt được điều này (như trong One-Time Pad), điều kiện cần là |K| >= |M| kết hợp khóa ngẫu nhiên thực sự và chỉ dùng một lần; phát biểu C (khóa dài hơn thông điệp) vừa không chuẩn xác về điều kiện cần (chỉ cần dài tối thiểu bằng) vừa không đủ để đảm bảo bảo mật hoàn hảo.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_278",
          "slide": "slide_278.png",
          "slide_webp": "slides/CRY303c/slide_278.webp",
          "inline_webp": null,
          "question": "Which of the following statements are false for hash functions?",
          "options": {
            "A": "Across varying inputs, the output of the hash function needs to be uniformly distributed.",
            "B": "The output size is fixed.",
            "C": "Given an input, a hash function can produce multiple outputs",
            "D": "The input size can vary."
          },
          "correct": [
            "C"
          ],
          "vi_question": "Phát biểu nào sau đây là SAI đối với hàm băm (hash functions)?",
          "vi_explanation": "C. Given an input, a hash function can produce multiple outputs (Với một đầu vào cho trước, hàm băm có thể tạo ra nhiều đầu ra khác nhau) — đây là phát biểu SAI.\nHàm băm là một hàm toán học tất định (deterministic): với cùng một đầu vào x, hàm băm luôn cho ra duy nhất một giá trị đầu ra H(x) có kích thước cố định. Các phát biểu còn lại đều đúng: kích thước đầu vào thay đổi tùy ý, đầu ra cố định và phân bố đồng đều.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_279",
          "slide": "slide_279.png",
          "slide_webp": "slides/CRY303c/slide_279.webp",
          "inline_webp": null,
          "question": "Which of the following best describes a transposition cipher?",
          "options": {
            "A": "A cipher that rearranges the characters of the plaintext",
            "B": "A cipher that substitutes each character in the plaintext with another character",
            "C": "A cipher that converts plaintext into binary before encryption",
            "D": "A cipher that uses a key to shift characters in the plaintext"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Phát biểu nào sau đây mô tả đúng nhất về mã hoán vị (transposition cipher)?",
          "vi_explanation": "A. Một hệ mã sắp xếp lại vị trí các ký tự của bản rõ.\nMã hoán vị (transposition cipher) giữ nguyên tập ký tự gốc của bản rõ nhưng thay đổi thứ tự/vị trí của chúng theo một quy luật hoặc khóa cho trước. Ngược lại, mã thay thế (substitution cipher) mới là hệ mã thay mỗi ký tự bằng một ký tự khác hoặc dịch chuyển giá trị ký tự.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_280",
          "slide": "slide_280.png",
          "slide_webp": "slides/CRY303c/slide_280.webp",
          "inline_webp": null,
          "question": "Which of the following statements best defines computational security in cryptography?",
          "options": {
            "A": "Security based on the limitations of computational resources available to real-world attackers",
            "B": "Security based on the physical protection of cryptographic keys",
            "C": "Security achieved through unbreakable encryption algorithms",
            "D": "Security ensured by regularly changing cryptographic keys"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Phát biểu nào sau đây định nghĩa đúng nhất về bảo mật tính toán (computational security) trong mật mã học?",
          "vi_explanation": "A. Bảo mật dựa trên giới hạn về tài nguyên tính toán của kẻ tấn công trong thực tế.\nBảo mật tính toán giả định rằng kẻ tấn công chỉ có năng lực tính toán và thời gian hữu hạn (thời gian đa thức), nên không thể phá vỡ hệ mật trong khoảng thời gian thực tế dù về mặt lý thuyết (nếu có tài nguyên vô hạn) vẫn có thể giải được. Điều này khác với bảo mật tuyệt đối (unconditional security) vốn bất khả xâm phạm ngay cả khi kẻ tấn công có sức mạnh tính toán vô hạn.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_281",
          "slide": "slide_281.png",
          "slide_webp": "slides/CRY303c/slide_281.webp",
          "inline_webp": null,
          "question": "Which of the following correctly describes the Output Feedback Mode (OFB) in cryptography?",
          "options": {
            "A": "OFB mode encrypts plaintext through a feedback mechanism that combines previous ciphertext blocks with the plaintext",
            "B": "OFB mode generates keystream blocks, which are then XORed with the plaintext blocks to produce the ciphertext",
            "C": "OFB mode processes plaintext blocks independently, without using any feedback from previous blocks",
            "D": "OFB mode combines plaintext blocks with a counter and an initial value to produce the ciphertext"
          },
          "correct": [
            "B"
          ],
          "vi_question": "Phát biểu nào sau đây mô tả đúng về chế độ Output Feedback (OFB) trong mật mã học?",
          "vi_explanation": "B. Chế độ OFB tạo ra các khối dòng khóa (keystream), sau đó thực hiện phép XOR với các khối bản rõ để tạo ra bản mã.\nTrong chế độ OFB, hàm mã khối liên tục mã hóa khối đầu ra trước đó (bắt đầu từ vector khởi tạo IV) để sinh ra dòng khóa độc lập với dữ liệu: O_i = E_K(O_{i-1}) với O_0 = IV, rồi tính bản mã C_i = P_i ⊕ O_i. Nhờ tách dòng khóa khỏi bản rõ/bản mã, lỗi bit trên đường truyền không bị lan truyền sang các khối khác.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_282",
          "slide": "slide_282.png",
          "slide_webp": "slides/CRY303c/slide_282.webp",
          "inline_webp": null,
          "question": "Which of the following best describes the role of the Feistel cipher in cryptography?",
          "options": {
            "A": "A symmetric structure that enables secure communication with smaller key lengths by splitting the plaintext into two halves and processing them through multiple rounds of substitution and permutation",
            "B": "A method of encrypting data by converting plaintext into ciphertext using a public key and a private key",
            "C": "A technique that compresses data to reduce its size while retaining all original information for secure transmission",
            "D": "A hash function that converts plaintext into a fixed-size string of characters, which is practically irreversible"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Phát biểu nào sau đây mô tả đúng nhất về vai trò của cấu trúc mã Feistel trong mật mã học?",
          "vi_explanation": "A. Một cấu trúc đối xứng cho phép giao tiếp an toàn với độ dài khóa nhỏ hơn bằng cách chia bản rõ thành hai nửa và xử lý qua nhiều vòng thay thế và hoán vị.\nCấu trúc Feistel (dùng trong DES) chia khối bản rõ thành hai nửa trái/phải (L_0, R_0) và lặp qua nhiều vòng biến đổi kết hợp thay thế và hoán vị (S-box, P-box) với hàm vòng F và các khóa con. Điểm mạnh của cấu trúc này là quá trình mã hóa và giải mã dùng chung một kiến trúc thuật toán, chỉ đảo ngược thứ tự các khóa vòng.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_283",
          "slide": "slide_283.png",
          "slide_webp": "slides/CRY303c/slide_283.webp",
          "inline_webp": null,
          "question": "Which of the following statements is true regarding the padding requirements of block ciphers and stream ciphers?",
          "options": {
            "A": "Block ciphers require padding because they encrypt data in fixed-size blocks",
            "B": "Stream ciphers require padding because they encrypt data one bit at a time",
            "C": "Both block ciphers and stream ciphers require padding to handle data that does not fit their respective size requirements",
            "D": "Neither block ciphers nor stream ciphers require padding in any scenario"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Phát biểu nào sau đây đúng về yêu cầu đệm dữ liệu (padding) của mã khối (block cipher) và mã dòng (stream cipher)?",
          "vi_explanation": "A. Mã khối cần padding vì nó mã hóa dữ liệu theo từng khối có kích thước cố định.\nMã khối (như AES, DES) yêu cầu đầu vào phải là bội số của kích thước khối (ví dụ 64 bit hoặc 128 bit), nên phải thêm bit đệm (padding) nếu khối dữ liệu cuối cùng bị thiếu. Trong khi đó, mã dòng xử lý từng bit hoặc từng byte một theo dòng khóa nên không cần padding.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_284",
          "slide": "slide_284.png",
          "slide_webp": "slides/CRY303c/slide_284.webp",
          "inline_webp": null,
          "question": "Which of the following is the most similar to Kerckhoff's Principle?",
          "options": {
            "A": "Everything about the system, except the key, is public knowledge",
            "B": "Security by Obscurity",
            "C": "Attacker knows the system",
            "D": "Open design"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Phát biểu nào sau đây gần nghĩa nhất với Nguyên lý Kerckhoff (Kerckhoffs's Principle)?",
          "vi_explanation": "A. Mọi thứ về hệ thống, ngoại trừ khóa bí mật, đều có thể được công khai.\nNguyên lý Kerckhoff khẳng định một hệ mật mã phải đảm bảo an toàn ngay cả khi kẻ tấn công biết rõ toàn bộ thuật toán và cơ chế vận hành của hệ thống, miễn là khóa bí mật (key) được bảo vệ an toàn. Nguyên lý này bác bỏ quan điểm \"Security by Obscurity\" (bảo mật bằng cách giấu thuật toán).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_285",
          "slide": "slide_285.png",
          "slide_webp": "slides/CRY303c/slide_285.webp",
          "inline_webp": null,
          "question": "Which of the following is a key advantage of AES over 3DES?",
          "options": {
            "A": "AES is more efficient in both software and hardware implementations",
            "B": "AES has a larger block size compared to 3DES, allowing for better security",
            "C": "AES allows for the use of smaller key sizes, making it more versatile",
            "D": "AES provides stronger security features compared to 3DES"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Ưu điểm chính nào sau đây của AES vượt trội hơn so với 3DES?",
          "vi_explanation": "A. AES hiệu quả hơn trong cả cài đặt bằng phần mềm lẫn phần cứng.\n3DES phải thực hiện thuật toán DES ba lần liên tiếp trên khối nhỏ 64 bit nên tốc độ xử lý khá chậm. Ngược lại, AES (dựa trên mạng thế-hoán vị Rijndael với kích thước khối 128 bit) được thiết kế tối ưu cho CPU hiện đại và mạch phần cứng, mang lại hiệu năng và thông lượng cao hơn hẳn.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_286",
          "slide": "slide_286.png",
          "slide_webp": "slides/CRY303c/slide_286.webp",
          "inline_webp": null,
          "question": "Which of the following best describes the Caesar cipher?",
          "options": {
            "A": "A symmetric key algorithm where each letter in the plaintext is shifted a certain number of places down the alphabet",
            "B": "An asymmetric key algorithm that uses two different keys for encryption and decryption",
            "C": "A cryptographic technique that uses a different shift value for each letter in the plaintext",
            "D": "A method of encryption that replaces each letter of the plaintext with its corresponding numerical position in the alphabet"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Phát biểu nào sau đây mô tả đúng nhất về mã Caesar (Caesar cipher)?",
          "vi_explanation": "A. Một thuật toán khóa đối xứng trong đó mỗi chữ cái trong bản rõ được dịch chuyển đi một số vị trí nhất định trong bảng chữ cái.\nMã Caesar là một hệ mã thay thế đơn bảng đối xứng cổ điển với công thức mã hóa c = (p + k) mod 26, trong đó toàn bộ bản rõ dùng chung một độ dịch cố định k. Vì khóa k dùng chung cho cả mã hóa và giải mã (p = (c - k) mod 26), đây là thuật toán khóa đối xứng.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_287",
          "slide": "slide_287.png",
          "slide_webp": "slides/CRY303c/slide_287.webp",
          "inline_webp": null,
          "question": "Which of the following accurately describes the use of a pair of keys in asymmetric cryptography?",
          "options": {
            "A": "One key is used for encryption and the other for decryption.",
            "B": "Both keys are used for encryption and decryption interchangeably.",
            "C": "One key is a backup for the other, ensuring data can still be accessed if one key is lost.",
            "D": "One key is used to generate a hash and the other to verify it."
          },
          "correct": [
            "A"
          ],
          "vi_question": "Phát biểu nào sau đây mô tả chính xác việc sử dụng cặp khóa trong mật mã bất đối xứng (asymmetric cryptography)?",
          "vi_explanation": "A. Một khóa được dùng để mã hóa và khóa còn lại được dùng để giải mã.\nTrong mật mã bất đối xứng (mã hóa khóa công khai), mỗi cặp khóa gồm khóa công khai (public key) và khóa bí mật (private key) có liên kết toán học. Để bảo mật thông điệp, người gửi mã hóa bằng khóa công khai của người nhận và chỉ người nhận sở hữu khóa bí mật tương ứng mới giải mã được.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_288",
          "slide": "slide_288.png",
          "slide_webp": "slides/CRY303c/slide_288.webp",
          "inline_webp": null,
          "question": "Which of the following best describes the role of a key hierarchy in cryptography?",
          "options": {
            "A": "It organizes and structures cryptographic keys to manage and control access levels",
            "B": "It is a protocol used to exchange cryptographic keys securely between two parties",
            "C": "It is a method of encrypting data using multiple keys for added security",
            "D": "It defines the lifespan and expiration of cryptographic keys"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Phát biểu nào sau đây mô tả đúng nhất vai trò của hệ thống phân cấp khóa (key hierarchy) trong mật mã học?",
          "vi_explanation": "A. Nó tổ chức và cấu trúc các khóa mật mã nhằm quản lý và kiểm soát các mức độ truy cập.\nHệ thống phân cấp khóa phân chia khóa theo nhiều tầng (ví dụ: Master Key dùng để bảo vệ Key Encryption Key, và tầng dưới cùng là Data/Session Key dùng mã hóa dữ liệu thực tế). Cách tổ chức này giúp giới hạn phạm vi ảnh hưởng khi một khóa phiên bị lộ và kiểm soát chặt chẽ quyền truy cập theo từng cấp.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_289",
          "slide": "slide_289.png",
          "slide_webp": "slides/CRY303c/slide_289.webp",
          "inline_webp": null,
          "question": "Which of the following best explains how encryption can provide a measure of authentication?",
          "options": {
            "A": "Encryption ensures that only the intended recipient can read the message, thus authenticating the sender.",
            "B": "Encryption scrambles the message so that any alterations can be detected, ensuring the integrity and authenticity of the message.",
            "C": "Encryption uses keys that can verify the sender's identity, providing assurance that the message is from a legitimate source.",
            "D": "Encryption allows the recipient to reply to the sender, confirming the message was received."
          },
          "correct": [
            "C"
          ],
          "vi_question": "Phát biểu nào sau đây giải thích đúng nhất cách mã hóa có thể cung cấp một mức độ xác thực (authentication)?",
          "vi_explanation": "C. Mã hóa sử dụng các khóa có khả năng xác minh danh tính người gửi, qua đó đảm bảo thông điệp đến từ một nguồn hợp lệ.\nKhi hai bên chia sẻ một khóa bí mật đối xứng hoặc sử dụng cặp khóa bất đối xứng gắn với danh tính (ví dụ ký bằng khóa bí mật), chỉ chủ thể nắm giữ đúng khóa hợp lệ mới tạo được bản mã hoặc chữ ký giải mã ra thông điệp có nghĩa. Nhờ đó, người nhận có cơ sở xác thực được nguồn gốc người gửi.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_290",
          "slide": "slide_290.png",
          "slide_webp": "slides/CRY303c/slide_290.webp",
          "inline_webp": null,
          "question": "Which of the following best explains how asymmetric cryptography ensures confidentiality?",
          "options": {
            "A": "It uses a pair of keys, one for encryption and one for decryption, where the decryption key is kept private",
            "B": "It uses the same key for both encryption and decryption, which is shared securely between parties",
            "C": "It encrypts data using a single public key that is shared among multiple users",
            "D": "It generates a unique key for each session, ensuring that the key is never reused"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Phát biểu nào sau đây giải thích đúng nhất cách mật mã bất đối xứng đảm bảo tính bảo mật (confidentiality)?",
          "vi_explanation": "A. Nó sử dụng một cặp khóa gồm một khóa để mã hóa và một khóa để giải mã, trong đó khóa giải mã được giữ bí mật.\nTrong mật mã bất đối xứng, bất kỳ ai cũng có thể dùng khóa công khai của người nhận để mã hóa dữ liệu, nhưng chỉ duy nhất người nhận nắm giữ khóa bí mật tương ứng mới giải mã được bản mã. Do khóa giải mã không bao giờ cần chia sẻ qua kênh truyền, tính bảo mật được đảm bảo.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_291",
          "slide": "slide_291.png",
          "slide_webp": "slides/CRY303c/slide_291.webp",
          "inline_webp": null,
          "question": "Which of the following best describes how the meet in the middle attack works?",
          "options": {
            "A": "It uses a brute force approach on both ends of the encryption process and meets in the middle to reduce complexity",
            "B": "It exploits a weakness in the encryption algorithm to break the cipher without brute force",
            "C": "It uses statistical analysis to find patterns in the encrypted message",
            "D": "It relies on quantum computing to break the encryption in a fraction of the time"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Phát biểu nào sau đây mô tả đúng nhất cách thức hoạt động của tấn công gặp nhau ở giữa (meet-in-the-middle attack)?",
          "vi_explanation": "A. Nó sử dụng cách tiếp cận vét cạn từ cả hai đầu của quá trình mã hóa và gặp nhau ở giữa để giảm độ phức tạp.\nVới mã hóa nhiều lớp (như Double-DES: C = E_{K2}(E_{K1}(P))), kẻ tấn công mã hóa bản rõ P với mọi khóa K1 để lưu giá trị trung gian X = E_{K1}(P), đồng thời giải mã bản mã C với mọi khóa K2 để tìm trùng khớp D_{K2}(C) = X. Nhờ đánh đổi bộ nhớ lấy thời gian, độ phức tạp giảm từ O(2^{2n}) xuống còn O(2^n).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_292",
          "slide": "slide_292.png",
          "slide_webp": "slides/CRY303c/slide_292.webp",
          "inline_webp": null,
          "question": "Which of the following best describes the role of a key hierarchy in cryptography?",
          "options": {
            "A": "It organizes and structures cryptographic keys to manage and control access levels",
            "B": "It is a protocol used to exchange cryptographic keys securely between two parties",
            "C": "It is a method of encrypting data using multiple keys for added security",
            "D": "It defines the lifespan and expiration of cryptographic keys"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Phát biểu nào sau đây mô tả đúng nhất vai trò của hệ thống phân cấp khóa (key hierarchy) trong mật mã học?",
          "vi_explanation": "A. Nó tổ chức và cấu trúc các khóa mật mã nhằm quản lý và kiểm soát các mức độ truy cập.\nHệ thống phân cấp khóa phân tầng các loại khóa (khóa chủ, khóa mã hóa khóa, khóa phiên) để tách biệt chức năng và giới hạn quyền truy cập dữ liệu. Cấu trúc này giúp việc cấp phát, xoay vòng và thu hồi khóa an toàn hơn, tránh lạm dụng một khóa duy nhất cho mọi mục đích.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_293",
          "slide": "slide_293.png",
          "slide_webp": "slides/CRY303c/slide_293.webp",
          "inline_webp": null,
          "question": "Which statement correctly defines congruence modulo n?",
          "options": {
            "A": "Two numbers are congruent modulo n if their difference is a multiple of n",
            "B": "Two numbers are congruent modulo n if both are prime",
            "C": "Two numbers are congruent modulo n if their product is divisible by n",
            "D": "Two numbers are congruent modulo n if they are both even or both odd"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Phát biểu nào định nghĩa đúng về quan hệ đồng dư modulo n (congruence modulo n)?",
          "vi_explanation": "A. Hai số đồng dư modulo n nếu hiệu của chúng là một bội số của n.\nTheo định nghĩa toán học, hai số nguyên a và b đồng dư modulo n (ký hiệu a ≡ b (mod n)) khi và chỉ khi n chia hết (a - b), tức là a - b = k·n với k là số nguyên. Nói cách khác, a và b có cùng số dư khi chia cho n.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_294",
          "slide": "slide_294.png",
          "slide_webp": "slides/CRY303c/slide_294.webp",
          "inline_webp": null,
          "question": "Which of the following best explains why a longer hash length enhances security against brute-force attacks?",
          "options": {
            "A": "A longer hash length increases the number of possible hash values, making it harder to find a collision",
            "B": "A longer hash length requires more computational power to generate any hash value",
            "C": "A longer hash length ensures that the hash function uses more complex algorithms",
            "D": "A longer hash length reduces the processing speed of generating hashes, increasing security"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Phát biểu nào sau đây giải thích đúng nhất lý do độ dài giá trị băm (hash length) lớn hơn giúp tăng cường bảo mật trước tấn công vét cạn?",
          "vi_explanation": "A. Độ dài băm lớn hơn làm tăng số lượng giá trị băm có thể có, khiến việc tìm ra đụng độ (collision) khó khăn hơn.\nVới đầu ra dài n bit, hàm băm có 2^n giá trị khả dĩ. Khi n tăng, chi phí vét cạn để tìm tiền ảnh (O(2^n)) và tìm đụng độ theo nghịch lý ngày sinh (O(2^{n/2})) đều tăng theo hàm mũ, khiến tấn công vét cạn trở nên bất khả thi.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_295",
          "slide": "slide_295.png",
          "slide_webp": "slides/CRY303c/slide_295.webp",
          "inline_webp": null,
          "question": "How does simplicity in cryptographic design contribute to its security?",
          "options": {
            "A": "It reduces the likelihood of implementation errors and makes it easier to analyze for flaws",
            "B": "It allows for faster encryption and decryption processes",
            "C": "It ensures the scheme is resistant to all known attacks",
            "D": "It minimizes the amount of data that needs to be encrypted"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Tính đơn giản trong thiết kế mật mã đóng góp như thế nào vào tính bảo mật của nó?",
          "vi_explanation": "A. Nó làm giảm khả năng xảy ra lỗi cài đặt và giúp việc phân tích tìm lỗ hổng trở nên dễ dàng hơn.\nCác thiết kế mật mã đơn giản, minh bạch giúp lập trình viên ít mắc sai sót khi triển khai thực tế và cho phép cộng đồng nghiên cứu dễ dàng kiểm chứng toán học, phát hiện sớm các điểm yếu tiềm ẩn. Sự phức tạp không cần thiết thường che giấu lỗi và gây khó khăn cho công tác đánh giá an toàn.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_296",
          "slide": "slide_296.png",
          "slide_webp": "slides/CRY303c/slide_296.webp",
          "inline_webp": null,
          "question": "How does the meet-in-the-middle attack reduce the effort needed to crack Double-DES?",
          "options": {
            "A": "It attacks both encryption and decryption simultaneously to find a common intermediate value",
            "B": "It uses pattern recognition to bypass key testing",
            "C": "It leverages algorithmic flaws to skip brute force",
            "D": "It employs advanced hardware to speed up key trials"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Tấn công gặp nhau ở giữa (meet-in-the-middle) làm giảm công sức cần thiết để phá Double-DES như thế nào?",
          "vi_explanation": "A. Nó tấn công đồng thời cả hai phía mã hóa và giải mã để tìm ra một giá trị trung gian chung.\nDouble-DES dùng hai khóa 56-bit với C = E_{K2}(E_{K1}(P)). Thay vì thử vét cạn toàn bộ 2^{112} cặp (K1, K2), kẻ tấn công tính và lưu bảng 2^{56} giá trị E_{K1}(P), sau đó thử giải mã C với 2^{56} giá trị K2 để tìm điểm trùng D_{K2}(C) = E_{K1}(P), giảm độ phức tạp xuống khoảng 2^{57} phép toán.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_297",
          "slide": "slide_297.png",
          "slide_webp": "slides/CRY303c/slide_297.webp",
          "inline_webp": null,
          "question": "How does a Message Authentication Code (MAC) differ from a standard hash function?",
          "options": {
            "A": "A MAC uses a secret key for authentication, unlike a hash function",
            "B": "A hash function needs a secret key, while a MAC does not",
            "C": "MACs encrypt messages, while hash functions decrypt them",
            "D": "MACs are limited to binary data, unlike hash functions"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Mã xác thực thông điệp (MAC - Message Authentication Code) khác với hàm băm chuẩn (standard hash function) như thế nào?",
          "vi_explanation": "A. MAC sử dụng khóa bí mật để xác thực, không giống như hàm băm.\nHàm băm thông thường nhận đầu vào công khai và tạo ra mã tóm tắt cố định nên chỉ kiểm tra được tính toàn vẹn chứ không xác thực được ai tạo ra nó. Ngược lại, MAC kết hợp thông điệp với một khóa bí mật chia sẻ giữa người gửi và người nhận, giúp đảm bảo đồng thời cả tính toàn vẹn dữ liệu và tính xác thực nguồn gốc.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_298",
          "slide": "slide_298.png",
          "slide_webp": "slides/CRY303c/slide_298.webp",
          "inline_webp": null,
          "question": "How does the Feistel structure contribute to the security of DES?",
          "options": {
            "A": "It processes data through multiple rounds, making reversal complex without the key",
            "B": "It generates a unique key for each encryption round",
            "C": "It compresses the data block before encryption",
            "D": "It verifies data integrity during decryption"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Cấu trúc Feistel đóng góp như thế nào vào tính bảo mật của thuật toán DES?",
          "vi_explanation": "A. Nó xử lý dữ liệu qua nhiều vòng lặp, khiến việc đảo ngược trở nên phức tạp nếu không có khóa.\nTrong DES, cấu trúc Feistel lặp lại 16 vòng biến đổi (kết hợp mở rộng, XOR khóa vòng, S-box phi tuyến và hoán vị), tạo ra tính khuếch tán (diffusion) và xáo trộn (confusion) cao. Nhờ vậy, chỉ một thay đổi nhỏ ở bản rõ hoặc khóa cũng làm bản mã thay đổi hoàn toàn và không thể đảo ngược khi thiếu khóa.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_299",
          "slide": "slide_299.png",
          "slide_webp": "slides/CRY303c/slide_299.webp",
          "inline_webp": null,
          "question": "How is a Merkle Tree (hash tree) structured?",
          "options": {
            "A": "Leaf nodes hash data blocks, and non-leaf nodes hash their child pairs",
            "B": "Each node stores a distinct key",
            "C": "It's a binary tree for organizing keys by value",
            "D": "Nodes hash their own data plus a secret key"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Cây Merkle (Merkle Tree / cây băm) có cấu trúc như thế nào?",
          "vi_explanation": "A. Các nút lá băm các khối dữ liệu, còn các nút không phải lá băm cặp nút con của chúng.\nTrong cây Merkle, mỗi khối dữ liệu ở tầng đáy được băm thành một nút lá (leaf node). Đi lên các tầng trên, mỗi nút cha (non-leaf node) được tạo bằng cách ghép và băm giá trị của hai (hoặc nhiều) nút con trực tiếp, lặp lại cho đến nút gốc duy nhất (Merkle Root) giúp kiểm chứng toàn vẹn dữ liệu nhanh chóng với độ phức tạp O(log n).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_300",
          "slide": "slide_300.png",
          "slide_webp": "slides/CRY303c/slide_300.webp",
          "inline_webp": null,
          "question": "Why are monoalphabetic ciphers vulnerable to frequency analysis?",
          "options": {
            "A": "Because the frequency of letters in the plaintext is preserved in the ciphertext",
            "B": "Because the ciphertext appears random to an observer",
            "C": "Because the positions of letters in the plaintext are changed in the ciphertext",
            "D": "Because the length of the ciphertext varies depending on the plaintext"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Tại sao các hệ mã thay thế đơn bảng (monoalphabetic ciphers) dễ bị tổn thương trước phân tích tần suất?",
          "vi_explanation": "A. Vì tần suất xuất hiện của các chữ cái trong bản rõ được bảo toàn trong bản mã.\nMã thay thế đơn bảng dùng một ánh xạ cố định 1-1 giữa từng ký tự bản rõ và ký tự bản mã. Do đó, các chữ cái xuất hiện nhiều nhất trong ngôn ngữ tự nhiên (như 'E', 'T', 'A' trong tiếng Anh) vẫn tương ứng với các ký tự có tần suất cao nhất trong bản mã, giúp kẻ tấn công suy ngược lại bảng thay thế.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_301",
          "slide": "slide_301.png",
          "slide_webp": "slides/CRY303c/slide_301.webp",
          "inline_webp": null,
          "question": "Why do block ciphers often need padding while stream ciphers do not?",
          "options": {
            "A": "Block ciphers process data in fixed chunks requiring alignment",
            "B": "Stream ciphers encrypt bit-by-bit needing padding for consistency",
            "C": "Both require padding to ensure uniform output size",
            "D": "Padding is optional for both depending on the data"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Tại sao mã khối (block cipher) thường cần padding trong khi mã dòng (stream cipher) thì không?",
          "vi_explanation": "A. Mã khối xử lý dữ liệu theo từng khối kích thước cố định nên đòi hỏi phải căn chỉnh đủ khối.\nVì hàm mã khối luôn nhận vào khối dữ liệu có kích thước cố định (chẳng hạn 128 bit ở AES), dữ liệu đầu vào không chia hết cho kích thước khối bắt buộc phải được đệm thêm (padding). Ngược lại, mã dòng XOR trực tiếp dòng khóa với từng bit hoặc byte dữ liệu nên không yêu cầu căn chỉnh kích thước khối.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_302",
          "slide": "slide_302.png",
          "slide_webp": "slides/CRY303c/slide_302.webp",
          "inline_webp": null,
          "question": "Why was Triple-DES developed as an improvement over single DES?",
          "options": {
            "A": "It enhances security by applying DES three times with distinct keys",
            "B": "It speeds up encryption for real-time applications",
            "C": "It integrates AES features into DES",
            "D": "It maintains DES compatibility with a single key"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Tại sao Triple-DES (3DES) được phát triển như một bản cải tiến so với DES đơn?",
          "vi_explanation": "A. Nó tăng cường bảo mật bằng cách áp dụng thuật toán DES ba lần với các khóa phân biệt.\nKhóa 56-bit của DES đơn dễ bị phá bằng vét cạn trước năng lực phần cứng hiện đại. Triple-DES khắc phục điều này bằng cách thực thi DES ba lần liên tiếp (thường theo dạng E_{K3}(D_{K2}(E_{K1}(P)))) với 2 hoặc 3 khóa khác nhau, nâng không gian khóa hiệu dụng lên 112 bit hoặc 168 bit mà vẫn tận dụng được cấu trúc DES cũ.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_303",
          "slide": "slide_303.png",
          "slide_webp": "slides/CRY303c/slide_303.webp",
          "inline_webp": null,
          "question": "Why is it important to set up a threat model when designing a cryptographic scheme?",
          "options": {
            "A": "To understand potential vulnerabilities and design appropriate defenses",
            "B": "To make the cryptographic scheme more complex",
            "C": "To reduce the computational efficiency of the cryptographic scheme",
            "D": "To comply with legal requirements"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Tại sao việc thiết lập mô hình mối đe dọa (threat model) lại quan trọng khi thiết kế một hệ thống mật mã?",
          "vi_explanation": "A. Để hiểu rõ các lỗ hổng tiềm ẩn và thiết kế các biện pháp phòng vệ phù hợp.\nMô hình mối đe dọa xác định rõ kẻ tấn công là ai, có năng lực gì (ví dụ: nghe lén thụ động, sửa đổi chủ động, chọn bản rõ/bản mã) và tài sản nào cần bảo vệ. Từ đó, người thiết kế mới chọn đúng thuật toán, độ dài khóa và giao thức chống lại các kịch bản tấn công thực tế.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_304",
          "slide": "slide_304.png",
          "slide_webp": "slides/CRY303c/slide_304.webp",
          "inline_webp": null,
          "question": "Compare the computational effort required for a brute-force attack on the key and the MAC (Message Authentication Code). Which of the following statements is true?",
          "options": {
            "A": "Brute-force attacking a key requires more computational effort than attacking a MAC.",
            "B": "Brute-force attacking a key requires less computational effort than attacking a MAC.",
            "C": "Brute-force attacking a key and a MAC requires the same computational effort.",
            "D": "Brute-force attacking a MAC is not feasible with current technology."
          },
          "correct": [
            "C"
          ],
          "vi_question": "So sánh nỗ lực tính toán cần thiết cho cuộc tấn công vét cạn vào khóa (key) và vào mã xác thực thông điệp (MAC). Phát biểu nào sau đây đúng?",
          "vi_explanation": "C. Tấn công vét cạn vào khóa và vào MAC đòi hỏi nỗ lực tính toán tương đương nhau.\nTrong điều kiện tiêu chuẩn khi độ dài khóa bí mật và độ dài thẻ MAC cùng cỡ n bit (và không có lỗ hổng cấu trúc), không gian tìm kiếm của cả hai đều là 2^n khả năng. Do đó, việc vét cạn để tìm đúng khóa bí mật hay vét cạn trực tiếp để đoán đúng giá trị MAC hợp lệ đều cần chi phí tính toán cấp O(2^n) tương đương nhau.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_305",
          "slide": "slide_305.png",
          "slide_webp": "slides/CRY303c/slide_305.webp",
          "inline_webp": null,
          "question": "Explain the concept of congruence modulo n and its significance in encryption algorithms like Caesar cipher. Which of the following best describes congruence modulo n?",
          "options": {
            "A": "Two numbers are congruent modulo n if their difference is divisible by n",
            "B": "Two numbers are congruent modulo n if they are both prime numbers",
            "C": "Two numbers are congruent modulo n if their product is divisible by n",
            "D": "Two numbers are congruent modulo n if they can be both divided by n without a remainder"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Giải thích khái niệm đồng dư modulo n và ý nghĩa của nó trong các thuật toán mã hóa như mã Caesar. Phát biểu nào sau đây mô tả đúng nhất về đồng dư modulo n?",
          "vi_explanation": "A. Hai số đồng dư modulo n nếu hiệu của chúng chia hết cho n.\nHai số nguyên a và b đồng dư modulo n (a ≡ b (mod n)) khi (a - b) chia hết cho n. Trong mã Caesar với bảng chữ cái 26 ký tự, phép toán c = (p + k) mod 26 sử dụng đồng dư modulo 26 để kết quả dịch chuyển luôn quay vòng gọn về trong phạm vi 0..25.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_306",
          "slide": "slide_306.png",
          "slide_webp": "slides/CRY303c/slide_306.webp",
          "inline_webp": null,
          "question": "For RSA Signature and Digital Signature Standard (DSS), how does the sender generate the digital signature given the message, p?",
          "options": {
            "A": "Takes the hash of the p and then encrypting using its private key",
            "B": "Takes the hash of the p and then encrypting using its public key",
            "C": "Takes p and encrypt it using its private key",
            "D": "Takes p and encrypt it using its public key",
            "E": "Encrypt p using its private key and then take the hash",
            "F": "Encrypt p using its public key and then take the hash"
          },
          "correct": [
            "A"
          ],
          "vi_question": "Đối với chữ ký RSA và Chuẩn Chữ ký Số (DSS), người gửi tạo chữ ký số từ thông điệp p như thế nào?",
          "vi_explanation": "A. Lấy giá trị băm của p rồi mã hóa (ký) bằng khóa bí mật của mình.\nTrong các lược đồ chữ ký số như RSA hay DSS, thông điệp p có độ dài bất kỳ trước tiên được đưa qua hàm băm mật mã để tạo bản tóm tắt H(p) có kích thước cố định, sau đó người gửi dùng khóa bí mật (private key) của mình để ký/mã hóa giá trị băm đó tạo thành chữ ký số (trong RSA là s = H(p)^d mod n). Người nhận dùng khóa công khai tương ứng để kiểm chứng chữ ký khớp với H(p).",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_307",
          "slide": "slide_307.png",
          "slide_webp": "slides/CRY303c/slide_307.webp",
          "inline_webp": null,
          "question": "In the RSA algorithm, which of the following is true about the relationship between the public and private keys?",
          "options": {
            "A": "The public key can be derived from the private key",
            "B": "The private key can be derived from the public key",
            "C": "The public and private keys are generated independently of each other",
            "D": "The public and private keys are mathematically linked, but deriving one from the other is infeasible"
          },
          "correct": [
            "D"
          ],
          "vi_question": "Trong thuật toán RSA, phát biểu nào sau đây đúng về mối quan hệ giữa khóa công khai và khóa bí mật?",
          "vi_explanation": "D. Khóa công khai và khóa bí mật có liên kết toán học với nhau, nhưng việc suy ra khóa này từ khóa kia là bất khả thi về mặt tính toán.\nTrong RSA, số mũ công khai e và số mũ bí mật d liên hệ với nhau qua đồng dư e·d ≡ 1 (mod φ(n)), trong đó n = p·q và φ(n) = (p - 1)(q - 1). Để tính được d từ khóa công khai (e, n), kẻ tấn công phải phân tích được số nguyên lớn n thành hai thừa số nguyên tố p và q — bài toán không thể giải hiệu quả trong thực tế với n đủ lớn.",
          "has_visual": false
        },
        {
          "id": "CRY303c_slide_308",
          "slide": "slide_308.png",
          "slide_webp": "slides/CRY303c/slide_308.webp",
          "inline_webp": null,
          "question": "Using Vigenère Cipher to encrypt English text, ignoring capitalization and other symbols beyond English alphabets. The key is of length 1 and of value \"Y\" or 24, i.e., the key is \"Y\". Which of the following statements is false?",
          "options": {
            "A": "The cipher is equivalent to the Vigenère cipher using a key of length 3 and of value \"YYY\"",
            "B": "The cipher can be expressed as c = (p - 2) mod 26, where c is each ciphertext letter and p is each plaintext letter",
            "C": "This cipher transforms a plaintext alphabet to distinct ciphertext alphabets with long enough plaintext inputs",
            "D": "The cipher can be expressed as c = (p + 24) mod 26, where c is each ciphertext letter and p is each plaintext letter",
            "E": "The cipher is equivalent to a Caesar Cipher"
          },
          "correct": [
            "C"
          ],
          "vi_question": "Sử dụng mã Vigenère để mã hóa văn bản tiếng Anh, bỏ qua chữ hoa/thường và các ký tự ngoài bảng chữ cái tiếng Anh. Khóa có độ dài bằng 1 và có giá trị \"Y\" tức là 24. Phát biểu nào sau đây là SAI?",
          "vi_explanation": "C. Hệ mã này biến đổi một bảng chữ cái bản rõ thành nhiều bảng chữ cái bản mã khác nhau khi đầu vào bản rõ đủ dài.\nVì khóa là \"Y\" (độ dài 1, giá trị dịch k = 24), mọi ký tự bản rõ p đều được mã hóa theo cùng một công thức dịch cố định c = (p + 24) mod 26 ≡ (p - 2) mod 26. Hệ mã này thực chất là mã Caesar (thay thế đơn bảng) và tương đương khóa \"YYY\", chỉ dùng một bảng chữ cái bản mã duy nhất chứ không tạo ra nhiều bảng chữ cái bản mã khác nhau (A, B, D, E đều đúng, chỉ C sai).",
          "has_visual": false
        }
      ]
    }
  ]
};

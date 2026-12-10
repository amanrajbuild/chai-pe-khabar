"""Turn digits into spoken Hindi words before a voice reads them, so "42" is read as बयालीस,
"30,000" as तीस हज़ार, "7:30" as साढ़े सात and "0.25" as शून्य पॉइंट दो पाँच.
Only used for the AI voice; the page text keeps its digits."""
import re

W = ('शून्य एक दो तीन चार पाँच छह सात आठ नौ दस ग्यारह बारह तेरह चौदह पंद्रह सोलह सत्रह अठारह उन्नीस बीस '
     'इक्कीस बाईस तेईस चौबीस पच्चीस छब्बीस सत्ताईस अट्ठाईस उनतीस तीस इकतीस बत्तीस तैंतीस चौंतीस पैंतीस छत्तीस '
     'सैंतीस अड़तीस उनतालीस चालीस इकतालीस बयालीस तैंतालीस चवालीस पैंतालीस छियालीस सैंतालीस अड़तालीस उनचास पचास '
     'इक्यावन बावन तिरपन चौवन पचपन छप्पन सत्तावन अट्ठावन उनसठ साठ इकसठ बासठ तिरसठ चौंसठ पैंसठ छियासठ सड़सठ '
     'अड़सठ उनहत्तर सत्तर इकहत्तर बहत्तर तिहत्तर चौहत्तर पचहत्तर छिहत्तर सतहत्तर अठहत्तर उन्यासी अस्सी इक्यासी '
     'बयासी तिरासी चौरासी पचासी छियासी सत्तासी अट्ठासी नवासी नब्बे इक्यानवे बानवे तिरानवे चौरानवे पचानवे छियानवे '
     'सत्तानवे अट्ठानवे निन्यानवे').split()
assert len(W) == 100


def words(n):
    """Whole number in the Indian system: करोड़, लाख, हज़ार, सौ."""
    n = int(n)
    if n < 100:
        return W[n]
    out = []
    for size, name in ((10 ** 7, 'करोड़'), (10 ** 5, 'लाख'), (1000, 'हज़ार'), (100, 'सौ')):
        if n >= size:
            q, n = divmod(n, size)
            out.append((words(q) if q >= 100 else W[q]) + ' ' + name)
    if n:
        out.append(W[n])
    return ' '.join(out)


def year(n):
    n = int(n)
    if 1100 <= n <= 1999 and n % 100:                     # 1996 -> उन्नीस सौ छियानवे
        return W[n // 100] + ' सौ ' + W[n % 100]
    return words(n)


def time_words(h, m):
    h, m = int(h), int(m)
    nxt = h % 12 + 1
    if m == 0:
        return W[h] + ' बजे'
    if m == 30:
        return {1: 'डेढ़', 2: 'ढाई'}.get(h, 'साढ़े ' + W[h]) + ' बजे'
    if m == 15:
        return 'सवा ' + W[h] + ' बजे'
    if m == 45:
        return {1: 'पौने दो', 2: 'पौने तीन'}.get(h, 'पौने ' + W[nxt]) + ' बजे'
    return W[h] + ' बजकर ' + W[m] + ' मिनट'


def decimal(s):
    whole, frac = s.split('.')
    return words(whole or 0) + ' पॉइंट ' + ' '.join(W[int(d)] for d in frac)


def num(s):
    s = s.replace(',', '')
    if '.' in s:
        return decimal(s)
    if len(s) == 4 and 1100 <= int(s) <= 2099:
        return year(s)
    return words(s)


NUM = r'\d[\d,]*(?:\.\d+)?'


# names people say in English
SAY_AS = {'G20': 'जी ट्वेंटी', 'G7': 'जी सेवन', '5G': 'फ़ाइव जी', '4G': 'फ़ोर जी', 'COVID-19': 'कोविड नाइनटीन', 'T20': 'टी ट्वेंटी',
          'ODI': 'वन डे', 'IPL': 'आई पी एल', 'UPI': 'यू पी आई', 'GDP': 'जी डी पी', 'RBI': 'आर बी आई', 'BJP': 'बी जे पी', 'BJD': 'बी जे डी'}


def speakable(text):
    t = text
    for k, v in SAY_AS.items():
        t = re.sub(r'(?<![A-Za-z0-9])' + re.escape(k) + r'(?![A-Za-z0-9])', v, t)
    t = re.sub(r'(\d{1,2}):(\d{2})\s*(?:बजे|baje)?', lambda m: time_words(m.group(1), m.group(2)) + ' ', t)
    t = re.sub(r'(\d{4})-(\d{2})\b', lambda m: year(m.group(1)) + ' से ' + W[int(m.group(2))], t)        # 2030-31
    t = re.sub(r'(' + NUM + r')\s*[–—]\s*(' + NUM + r')(\s*%)?',
               lambda m: num(m.group(1)) + ' से ' + num(m.group(2)) + (' percent' if m.group(3) else ''), t)  # 4–4.25%
    t = re.sub(r'(\d+)-(\d+)', lambda m: num(m.group(1)) + ', ' + num(m.group(2)), t)                     # scores 21-10
    t = re.sub(r'(' + NUM + r')\s*%', lambda m: num(m.group(1)) + ' percent', t)
    t = re.sub(r'(?:Rs\.?|₹)\s*(' + NUM + r')(\s*(?:करोड़|लाख|हज़ार|crore|lakh))?',
               lambda m: num(m.group(1)) + (m.group(2) or '') + ' रुपये', t)
    t = re.sub(r'(?<![A-Za-z\d.,])' + NUM + r'(?![A-Za-z\d])',   # leave names like G20, 5G, COVID-19 alone
               lambda m: num(m.group(0).rstrip(',')) + (',' if m.group(0).endswith(',') else ''), t)
    return re.sub(r'\s{2,}', ' ', t).strip()


if __name__ == '__main__':
    for x in ['3 December को 42 लोग', '30,000 करोड़', 'शाम 7:30 बजे', 'करीब 1:30 बजे', '0.25 percent बढ़ाकर 4 से 4.25 percent',
              '4–4.25%', '2030-31 तक', '21-10, 21-12 से', '1996 का treaty', '2026 की दूसरी hike', '3 लाख 64 हज़ार',
              'Rs 25 लाख', '302 metre', '1,23,45,678', 'Game 13', 'score 7-5 है', 'G20 summit', 'iPhone 17']:
        print(x, '->', speakable(x))

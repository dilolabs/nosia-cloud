import os
from pathlib import Path
import unittest

SITE = Path(os.environ.get("SITE_DIR", "/tmp/opencode/nosia-24-site"))


class CalendarTest(unittest.TestCase):
    def test_invites(self):
        ids = set()
        for lang, title, country in (
            ("fr", "Ouverture de Nosia Cloud", "Suisse"),
            ("en", "Nosia Cloud launch", "Switzerland"),
        ):
            with self.subTest(lang=lang):
                path = SITE / f"launch-{lang}.ics"
                self.assertTrue(path.is_file(), path)
                raw = path.read_bytes()
                self.assertTrue(raw.endswith(b"END:VCALENDAR\r\n"))
                self.assertNotIn(b"\n", raw.replace(b"\r\n", b""))
                self.assertLessEqual(max(map(len, raw.split(b"\r\n"))), 75)
                lines = raw.decode("utf-8").replace("\r\n ", "").splitlines()
                self.assertEqual(lines[0], "BEGIN:VCALENDAR")
                self.assertEqual(lines.count("BEGIN:VEVENT"), 1)
                self.assertEqual(lines.count("END:VEVENT"), 1)
                self.assertIn("DTSTART;VALUE=DATE:20261224", lines)
                self.assertIn("DTEND;VALUE=DATE:20261225", lines)
                self.assertIn("SUMMARY:" + title, lines)
                self.assertIn("URL:https://nosia.cloud/", lines)
                self.assertNotIn("BEGIN:VALARM", lines)
                description = next(x for x in lines if x.startswith("DESCRIPTION:"))
                for term in ("https://nosia.cloud/", "France : Scaleway", f"{country} : Infomaniak"):
                    self.assertIn(term, description)
                ids.add(next(x for x in lines if x.startswith("UID:")))
        self.assertEqual(len(ids), 1)

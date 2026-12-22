# Romih Website

## 평소에
1. Media/공연 폴더 안에 website 폴더를 만들고 올릴 사진을 복사한다 (커버는 cover.jpg).
2. 시트에서 Publish=y, Mood=chain/bow, Folder=공연 폴더 이름.
3. publish.command(Mac) 또는 publish.bat(Windows) 더블클릭.
4. GitHub Desktop에서 Commit → Push.

## 처음 한 번
- Python 설치 후: python3 -m pip install pillow pillow-heif   (Windows는 python3 대신 py)
- 시트 Sheet1의 N~S열 머리글: Publish, Mood, Folder, SoundCloud Link, YouTube Link, Tickets
- 새 탭 Web의 A1:
  =FILTER(CHOOSECOLS(Sheet1!A:S,2,3,4,6,14,15,16,17,18,19),(Sheet1!N:N="y")+(ROW(Sheet1!N:N)=1))
- 파일 → 공유 → 웹에 게시 → Web 탭만 → CSV. 링크를 config.json의 sheet_csv_url에 넣는다.
- config.json의 photo_root를 하드의 Media 폴더 경로로 바꾼다.
- GitHub Settings → Pages → Deploy from a branch (main, / root)

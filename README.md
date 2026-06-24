# Fetal Echo Report

Statyczna aplikacja webowa do przygotowania opisu echokardiograficznego płodu. Łączy formularz raportu z kalkulatorem Z-score z projektu `fetal_echo`.

## Uruchomienie

Otwórz `index.html` bezpośrednio albo uruchom lokalny serwer:

```bash
python3 -m http.server 8080
```

Następnie wejdź na `http://localhost:8080`.

## Pola zidentyfikowane w szablonie

- wskazanie, numer ciąży, LMP, EDD i GA;
- ryzyka I trymestru: T21, T18, T13, preeklampsja, FGR/IUGR i poród przedwczesny;
- wynik badania II trymestru / ostatniego USG, EFW i centyl;
- powtarzalne wpisy kolejnych badań USG z datą i GA obliczanym względem EDD;
- jakość obrazowania, liczba płodów, prezentacja, rytm i FHR;
- biometria: BPD, HC, AC i FL;
- pomiary serca: MV, LVmin, LVmaj, AV, AscAo, cieśń 3VT/SAG, DscAo, TV, RVmin, RVmaj, PV, MPA, RPA, LPA i DA;
- Doppler: AV, PV, MV, TV, cieśń, DA, DV, UV, UA i MCA;
- zdania opisu strukturalnego, nieprawidłowości, wnioski, zalecenia i komentarz.

## Obliczenia automatyczne

- EDD = LMP + 280 dni;
- GA z LMP i daty badania oraz EDD z GA i daty badania;
- Z-score względem FL i GA dla 16 pomiarów;
- gradient maksymalny `PG = 4 × vmax²`;
- E/A dla MV i TV;
- S/D dla UA i MCA oraz S/D i D/A dla DV;
- proporcje Isth/DA, TV/MV, PV/AV i RVmin/LVmin;
- lista brakujących pól wymaganych przed finalizacją.

Sekcje biometrii, pomiarów serca i Dopplera są domyślnie zwinięte. Zdania opisu mają trzy stany: prawidłowe, nieprawidłowe (automatyczny szablon zaprzeczenia) i pomiń.

Wartości ryzyka, EFW/centyl oraz interpretacje kliniczne pozostają danymi wejściowymi i nie są automatycznie wyznaczane.

## Źródła modeli

- Schneider C. et al. *Development of Z-scores for fetal cardiac dimensions from echocardiography*. Ultrasound Obstet Gynecol. 2005;26:599–605.
- Pasquini L. et al. *Z-scores of the fetal aortic isthmus and duct: an aid to assessing arch hypoplasia*. Ultrasound Obstet Gynecol. 2007;29:628–633.
- Datowanie LMP: ACOG Committee Opinion No. 700, EDD 280 dni od pierwszego dnia LMP.

Narzędzie wymaga weryfikacji osoby wykonującej badanie i nie powinno samodzielnie podejmować decyzji klinicznych.

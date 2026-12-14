# -*- coding: utf-8 -*-
"""İngiliz Kültür Esenler: her eğitim için ayrı sayfa üretir (src/pages/<slug>.html).
Çalıştırma (proje klasöründen):  python -I tools/gen_program_pages.py .
Sonra: node build.mjs

Kural: metinlerde yalnızca sitede zaten yer alan, şubenin bildirdiği bilgiler kullanılır
(A1–C1 gruplar, 7/24 online platform, eğitim koçu, Çift Diploma vb.). Süre, ücret, garanti,
sertifika türü gibi teyit edilmemiş iddialar eklenmez. Görseller yalnızca Pexels."""
import sys, os, html, json

ROOT = sys.argv[1] if len(sys.argv) > 1 else '.'
PX = 'https://images.pexels.com/photos/{0}/pexels-photo-{0}.jpeg?auto=compress&amp;cs=tinysrgb&amp;w={1}'
E = lambda s: html.escape(s, quote=False)

DEFAULT_STEPS = [
    ('Seviye tespiti', 'Online seviye tespit sınavıyla ya da şubemizdeki kısa bir görüşmeyle mevcut seviyeniz belirlenir.'),
    ('Size uygun grup', 'Seviyenize ve uygun olduğunuz gün ve saatlere göre grubunuz belirlenir.'),
    ('Dersler ve ders dışı çalışma', 'Sınıftaki derslerin yanında 7/24 açık online platformda çalışmaya devam edersiniz.'),
    ('Gelişim takibi', 'Eğitim koçunuz gelişiminizi takip eder; her seviyenin sonunda ilerlemeniz ölçülür.'),
]

P = [
  dict(slug='genel-ingilizce', name='Genel İngilizce', course='Genel İngilizce', img=5427868, no='01',
       card="A1'den C1'e konuşma, dinleme, okuma ve yazmayı birlikte geliştirin. Seviyenize uygun gruba yerleşirsiniz.",
       lead="A1'den C1'e, konuşma, dinleme, okuma ve yazmayı birlikte geliştiren temel İngilizce programımız.",
       about=['Genel İngilizce, dört temel beceriyi aynı anda geliştiren ana programımızdır. Dilbilgisi ve kelime, konuşma ve dinleme pratiğiyle birlikte çalışılır; böylece öğrendiklerinizi sınıfta hemen kullanırsınız.',
              'Seviye tespitinden sonra size uygun gruba yerleşir, her seviyenin sonunda gelişiminizi ölçeriz. Derslerin dışında 7/24 açık online platformda çalışmaya devam edebilirsiniz.'],
       levels=True,
       after='Hangi seviyeden başlayacağınızı seviye tespit sınavı belirler; her seviyeyi tamamladığınızda bir sonrakine geçersiniz.',
       checks=["A1'den C1'e seviyeye göre gruplar", 'Her seviyenin sonunda gelişim ölçümü', '7/24 açık online platformla ders dışı çalışma', 'Eğitim koçu desteği'],
       who_intro='İngilizcesini adım adım ve düzenli bir programla geliştirmek isteyen herkes için uygundur.',
       who=['İngilizceye sıfırdan başlamak isteyenler',
            'Yarım kalan İngilizcesini tamamlamak isteyenler',
            'Günlük hayatta, işte ya da seyahatte İngilizce kullanmak isteyenler',
            'İleride sınav ya da yurtdışı hedefi için sağlam bir temel isteyenler']),
  dict(slug='konusma-odakli-ingilizce', name='Konuşma Odaklı İngilizce', course='Konuşma Odaklı İngilizce', img=6684600, no='02',
       card='Grameri bilip konuşmakta zorlananlar için günlük hayat, iş ve seyahat konuşmalarıyla akıcılık ve özgüven.',
       lead='Grameri bilen ama konuşurken zorlananlar için; akıcılık ve özgüven kazandıran konuşma ağırlıklı program.',
       about=['Bu programda derslerin büyük bölümü konuşma pratiğine ayrılır. Günlük hayat, iş ve seyahat durumlarını sınıfta canlandırır, öğrendiğiniz kalıpları gerçek bir konuşmada kullanırsınız.',
              'Telaffuz ve dinleme çalışmalarıyla karşınızdakini daha rahat anlar, kendinizi daha net ifade edersiniz. Online platformda ana dili İngilizce olan eğitmenlerle yapılan konuşma dersleriyle pratiğinizi sınıf dışında da sürdürürsünüz.'],
       checks=['Günlük hayat ve seyahat konuşmaları', 'İş görüşmesi ve toplantı pratiği', 'Telaffuz ve dinleme çalışmaları', 'Online platformda ana dili İngilizce eğitmenlerle konuşma dersleri'],
       steps=[DEFAULT_STEPS[0],
              ('Seviyenize uygun grup', 'Benzer seviyedeki katılımcılarla aynı grupta, konuşmaya ağırlık veren derslere katılırsınız.'),
              ('Canlandırma ve pratik', 'Gerçek hayattan durumları sınıfta konuşarak çalışır, eğitmeninizden geri bildirim alırsınız.'),
              ('Sınıf dışında konuşma', 'Online platformdaki konuşma dersleriyle pratiğinizi derslerin arasında da sürdürürsünüz.')],
       who_intro='Temel dilbilgisini bilen ve konuşma becerisini geliştirmek isteyenler için uygundur.',
       who=['Dilbilgisini bildiği halde konuşurken duraksayanlar',
            'Yabancı biriyle konuşurken çekinenler',
            'İş görüşmesine ya da toplantılara hazırlananlar',
            'Seyahatte kendini rahat ifade etmek isteyenler']),
  dict(slug='cocuklar-icin-ingilizce', name='Çocuklar İçin İngilizce', course='Çocuklar İçin İngilizce (Kids)', img=8466907, no='03',
       card='İngilizceyi oyun, şarkı ve projelerle sevdiriyoruz. Yaşa göre ayrı gruplarda, konuşmaya ağırlık veren dersler.',
       lead='Çocuğunuz İngilizceyi oyun, şarkı ve projelerle, yaşına uygun gruplarda severek öğrensin.',
       about=['Çocuklar dili kurallardan çok tekrar, oyun ve deneyimle öğrenir. Kids derslerimizi bu yüzden oyun, şarkı ve proje temelli etkinlikler üzerine kuruyor; kelime bilgisine ve konuşmaya ağırlık veriyoruz.',
              'Çocuklar yaşlarına göre ayrı gruplarda ders alır. Gelişimleri düzenli olarak takip edilir ve veliler bilgilendirilir. Amacımız İngilizcenin çocuk için ezberlenecek bir ders değil, kullanılan bir dil olması.'],
       checks=['Yaşa göre ayrı gruplar', 'Oyun, şarkı ve proje temelli dersler', 'Kelime ve konuşma odaklı içerik', 'Gelişimin düzenli takibi'],
       steps=[('Çocuk seviye tespiti', '7–14 yaş için hazırladığımız online sınavla ya da şubemizdeki kısa bir görüşmeyle çocuğunuzun seviyesi belirlenir.'),
              ('Yaşa uygun grup', 'Çocuğunuz yaşına ve seviyesine uygun bir gruba yerleşir.'),
              ('Oyunla öğrenme', 'Oyun, şarkı ve projelerle kelime ve konuşma becerileri gelişir.'),
              ('Düzenli takip', 'Çocuğunuzun gelişimi düzenli olarak takip edilir.')],
       who_intro='İngilizceyle erken yaşta, sevdirerek tanışmasını istediğiniz çocuklar için uygundur.',
       who=['İngilizceyle ilk kez tanışacak çocuklar',
            'Okuldaki İngilizce dersinde desteğe ihtiyaç duyan öğrenciler',
            'Bildiklerini konuşmaya dökmekte çekingen davranan çocuklar',
            'Çocuğunun yabancı dile erken yaşta başlamasını isteyen veliler']),
  dict(slug='gencler-icin-ingilizce', name='Gençler İçin İngilizce', course='Gençler İçin İngilizce (Teens)', img=8423101, no='04',
       card='Okul derslerine destek, LGS ve YKS İngilizce hazırlığı ve yurtdışında da geçerli Çift Diploma programı.',
       lead='Ortaokul ve lise öğrencilerine okul İngilizcesine destek, LGS ve YKS İngilizce hazırlığı ve Çift Diploma programı.',
       about=['Teens programı ortaokul ve lise öğrencileri için hazırlanır. Okulda işlenen konuları destekler, LGS ve YKS İngilizce bölümlerine hazırlanan öğrencilerle bu sınavlara yönelik çalışırız.',
              'Lise öğrencileri, yurtdışında da geçerli Çift Diploma programına katılabilir. Eğitim koçu desteğiyle öğrencinin çalışma planı ve gelişimi düzenli olarak takip edilir.'],
       checks=['Okul derslerine destek', 'LGS ve YKS İngilizce hazırlığı', 'Çift Diploma programı', 'Eğitim koçu desteği'],
       steps=[DEFAULT_STEPS[0],
              ('Hedefe göre grup', 'Öğrencinin seviyesine ve hedefine (okul desteği, LGS ya da YKS) göre grubu belirlenir.'),
              ('Dersler ve çalışma planı', 'Derslerin yanında eğitim koçuyla birlikte haftalık bir çalışma planı hazırlanır.'),
              ('Gelişim takibi', 'Öğrencinin gelişimi düzenli olarak takip edilir.')],
       who_intro='Ortaokul ve lise öğrencileri seviyelerine ve hedeflerine göre gruplara yerleştirilir.',
       who=['Okuldaki İngilizce derslerinde zorlanan öğrenciler',
            'LGS ya da YKS İngilizce bölümüne hazırlanan öğrenciler',
            'Lise eğitimiyle birlikte Çift Diploma almak isteyenler',
            'Bildiğini konuşmaya dökemeyen öğrenciler']),
  dict(slug='sinav-ingilizcesi', name='YDS · YÖKDİL · YKS-DİL', course='Sınav İngilizcesi (YDS / YÖKDİL / YKS-DİL)', img=40490251, no='05',
       card='Deneme sınavları, soru çözüm teknikleri ve düzenli geri bildirimle hedef puanınıza hazırlanın.',
       lead='Akademik kariyer, kadro ve üniversite hedefleri için ulusal İngilizce sınavlarına hedef puan odaklı hazırlık.',
       about=['YDS, YÖKDİL ve YKS-DİL; akademik kariyer, kadro ve üniversite hedefleri için çoğu zaman belirleyici olan sınavlardır. Hazırlık programımızda sınavın soru tiplerini tek tek çalışır, her biri için çözüm tekniklerini öğrenirsiniz.',
              'Düzenli deneme sınavlarıyla nerede olduğunuzu görür, geri bildirimle eksiklerinize odaklanırsınız. Kelime ve okuma çalışmaları, sınavda zaman kazanmanızı sağlar.'],
       checks=['Deneme sınavları', 'Soru tiplerine göre çözüm teknikleri', 'Düzenli geri bildirim', 'Kelime ve okuma çalışmaları'],
       steps=[('Başlangıç değerlendirmesi', 'Mevcut seviyeniz ve hedef puanınız belirlenir.'),
              ('Soru tipi çalışmaları', 'Sınavdaki her soru tipi için çözüm teknikleri çalışılır.'),
              ('Deneme sınavları', 'Düzenli deneme sınavlarıyla ilerlemeniz ölçülür.'),
              ('Geri bildirim', 'Deneme sonuçlarına göre eksik konularınıza odaklanırsınız.')],
       who_intro='Ulusal İngilizce sınavlarından belirli bir puan hedefleyen herkes için uygundur.',
       who=['Akademik kariyer için YDS ya da YÖKDİL puanına ihtiyaç duyanlar',
            'Kadro ya da yabancı dil tazminatı için sınava girecekler',
            'YKS-DİL ile üniversitede dil bölümlerini hedefleyen öğrenciler',
            'Önceki sınav puanını yükseltmek isteyenler']),
  dict(slug='ielts-toefl-pte', name='IELTS · TOEFL · PTE', course='IELTS / TOEFL / PTE Hazırlık', img=31367502, no='06',
       card='Yurtdışı başvurusu, yüksek lisans ve iş için uluslararası sınavlara hedef puan odaklı hazırlık.',
       lead='Yurtdışında eğitim, yüksek lisans başvurusu ya da iş için uluslararası sınavlara hedef puan odaklı hazırlık.',
       about=['IELTS, TOEFL ve PTE; okuma, dinleme, konuşma ve yazma becerilerinin dördünü birden ölçer. Hazırlık programımızda her beceriye ayrı ayrı çalışır, sınavın formatına ve zamanlamasına alışırsınız.',
              'Yazma ve konuşma bölümlerinde yaptığınız çalışmalara geri bildirim alırsınız. Yurtdışı eğitim danışmanlığımızla birlikte, başvuracağınız okulun istediği puana göre bir plan yapılır.'],
       checks=['Dört beceriye yönelik çalışma', 'Deneme sınavları', 'Yazma ve konuşma bölümlerine geri bildirim', 'Yurtdışı eğitim danışmanlığıyla birlikte planlama'],
       steps=[('Hedef puan', 'Başvuracağınız okulun ya da kurumun istediği puan ve mevcut seviyeniz belirlenir.'),
              ('Dört beceri çalışması', 'Okuma, dinleme, konuşma ve yazma bölümleri için ayrı ayrı çalışılır.'),
              ('Deneme sınavları', 'Sınav formatında denemelerle zamanlamaya alışırsınız.'),
              ('Geri bildirim', 'Yazma ve konuşma çalışmalarınıza geri bildirim alırsınız.')],
       who_intro='Uluslararası bir İngilizce sınav puanına ihtiyaç duyan herkes için uygundur.',
       who=['Yurtdışında lisans ya da yüksek lisans başvurusu yapacaklar',
            'İş ya da göç başvurusu için sınav puanı gerekenler',
            'Hangi sınava gireceğine karar vermek isteyenler',
            'Önceki sınav puanını yükseltmek isteyenler']),
  dict(slug='online-ingilizce', name='Online İngilizce', course='Online İngilizce', img=7092515, no='07',
       card='Şubeye gelemediğiniz günlerde 7/24 açık online platform ve eğitim koçu desteğiyle çalışmaya devam edin.',
       lead='Şubeye gelemediğiniz günlerde de öğrenme durmasın: 7/24 açık online platform ve eğitim koçu desteği.',
       about=['Online İngilizce ile istediğiniz yerden ve istediğiniz saatte çalışabilirsiniz. 7/24 açık online eğitim platformunda derslerinizi tekrar eder, alıştırmalarla öğrendiklerinizi pekiştirirsiniz.',
              'Platformda ana dili İngilizce olan eğitmenlerle konuşma dersleri yapılır. Eğitim koçunuz çalışmalarınızı takip eder; ders materyalleri ücretsiz olarak sunulur.'],
       checks=['7/24 açık online platform', 'Ana dili İngilizce eğitmenlerle konuşma dersleri', 'Eğitim koçu desteği', 'Ücretsiz ders materyalleri'],
       steps=[DEFAULT_STEPS[0],
              ('Platforma erişim', 'Seviyenize uygun içerikle online platformda çalışmaya başlarsınız.'),
              ('Konuşma dersleri', 'Ana dili İngilizce eğitmenlerle konuşma derslerine katılırsınız.'),
              ('Koç takibi', 'Eğitim koçunuz çalışmalarınızı ve gelişiminizi takip eder.')],
       who_intro='Zamanı ya da ulaşımı kısıtlı olan herkes için uygundur.',
       who=['Yoğun tempoda çalışanlar',
            'Sık seyahat edenler',
            'Şubeye gelemediği günlerde de çalışmaya devam etmek isteyenler',
            'Kendi temposunda ve kendi saatinde çalışmayı sevenler']),
  dict(slug='birebir-ozel-ders', name='Birebir Özel Ders', course='Birebir Özel Ders', img=6502728, no='08',
       card='Size özel içerik, sizin temponuz, sizin saatiniz. Hedefinize birebir derslerle ilerleyin.',
       lead='Kendi temponuzda, size özel hazırlanan içerikle ve sizin belirlediğiniz saatlerde ilerleyin.',
       about=['Birebir derslerde program tamamen sizin hedefinize göre hazırlanır. Genel İngilizce, bir sınav ya da iş İngilizcesi üzerinde çalışabilirsiniz; ders içeriği buna göre seçilir.',
              'Eğitmeniniz yalnızca sizinle çalıştığı için tempo sizin öğrenme hızınıza göre ayarlanır. Ders saatlerini birlikte planlıyor, eksiklerinize göre bir çalışma planı hazırlıyoruz.'],
       checks=['Size özel içerik', 'Esnek ders saatleri', 'Kişiye özel çalışma planı', 'Genel, sınav ya da iş İngilizcesi'],
       steps=[DEFAULT_STEPS[0],
              ('Size özel plan', 'Hedefinize, seviyenize ve uygun saatlerinize göre ders içeriği ve programı birlikte belirlenir.'),
              ('Birebir dersler', 'Eğitmeninizle yalnızca sizin ihtiyacınız olan konular üzerinde çalışırsınız.'),
              ('Gelişim takibi', 'Gelişiminize göre çalışma planınız güncellenir.')],
       who_intro='Grup programına uymayan bir hedefi ya da zaman planı olan herkes için uygundur.',
       who=['Belirli bir tarihe kadar hedefine ulaşması gerekenler',
            'Yoğun iş temposu nedeniyle sabit grup saatlerine katılamayanlar',
            'Konuşma, sınav ya da iş İngilizcesi gibi tek bir konuya yoğunlaşmak isteyenler',
            'Kendi hızında ilerlemek isteyenler']),
  dict(slug='kurumsal-ingilizce', name='Kurumsal İngilizce', course='Kurumsal İngilizce', img=7698712, no='09',
       card='Ekibinize toplantı, sunum ve yazışma odaklı, şirketinizin ihtiyacına göre planlanan İngilizce eğitimi.',
       lead='Şirketinizin ekibine toplantı, sunum, e-posta ve telefon görüşmesi odaklı İngilizce eğitimi.',
       about=['Kurumsal İngilizce programında önce çalışanlarınızın seviyesini belirliyor, ardından şirketinizin sektörüne ve ekibin pozisyonlarına göre bir program hazırlıyoruz.',
              'Derslerde toplantıya katılma, sunum yapma, e-posta yazma ve telefonla görüşme gibi iş hayatında gerçekten karşılaşılan durumlar çalışılır.'],
       checks=['Seviye tespitiyle gruplama', 'Sektöre ve pozisyona göre içerik', 'Toplantı ve sunum pratiği', 'İş yazışmaları'],
       steps=[('İhtiyaç görüşmesi', 'Şirketinizin hedeflerini, ekibin yapısını ve uygun ders zamanlarını birlikte konuşuruz.'),
              ('Çalışanlara seviye tespiti', 'Katılacak çalışanların seviyesi belirlenir, gerekirse farklı seviyelerde gruplar oluşturulur.'),
              ('Şirketinize özel program', 'Sektörünüze ve pozisyonlara göre hazırlanan derslerle eğitim başlar.'),
              ('Gelişim takibi', 'Çalışanlarınızın gelişimi düzenli olarak takip edilir.')],
       who_intro='Ekibinin İngilizcesini geliştirmek isteyen şirketler için uygundur.',
       who=['Yurtdışındaki müşteri ya da tedarikçilerle çalışan ekipler',
            'Uluslararası toplantılara katılan yöneticiler',
            'İngilizce yazışma ve sunum yapan çalışanlar',
            'Çalışanlarına gelişim olanağı sunmak isteyen işletmeler']),
]

COURSE_OPTIONS = open(os.path.join(ROOT, 'src/partials/course-options.html'), encoding='utf-8').read()

ASIDE_FEATS = [
    ('i-book', 'Seviyeye göre gruplar'),
    ('i-clock', '7/24 online platform'),
    ('i-user', 'Eğitim koçu desteği'),
]


def options_for(course):
    a = '<option>%s</option>' % E(course)
    assert a in COURSE_OPTIONS, course
    return COURSE_OPTIONS.replace(a, '<option selected>%s</option>' % E(course), 1)


def checks(items):
    return '\n'.join('            <li><svg class="ico" aria-hidden="true"><use href="#i-check"/></svg>%s</li>' % E(x) for x in items)


def page(p, i):
    steps = p.get('steps', DEFAULT_STEPS)
    others = [P[(i + k) % len(P)] for k in (1, 2, 3)]
    name = E(p['name'])
    about = '\n'.join('          <p>%s</p>' % E(t) for t in p['about'])
    extra = ''
    if p.get('levels'):
        extra = '''
          <div class="plevels" aria-label="Seviyeler: A1'den C1'e">
            <div class="plevels__groups"><span>Başlangıç</span><span>Orta</span><span>İleri</span></div>
            <ol class="plevels__list"><li>A1</li><li>A2</li><li>B1</li><li>B2</li><li>C1</li></ol>
          </div>'''
        if p.get('after'):
            extra += '\n          <p>%s</p>' % E(p['after'])
    steps_html = '\n'.join('            <li class="psteps__item"><span class="psteps__no">%02d</span><div><h3>%s</h3><p>%s</p></div></li>' % (n + 1, E(t), E(d)) for n, (t, d) in enumerate(steps))
    feats = '\n'.join('            <li><span class="pfeat__ico"><svg class="ico" aria-hidden="true"><use href="#%s"/></svg></span><div><strong>%s</strong></div></li>' % (ic, E(t)) for ic, t in ASIDE_FEATS)
    rel = '\n'.join('''        <a class="pcard" href="%s.html">
          <span class="pcard__bg" style="background-image:url('%s')" aria-hidden="true"></span>
          <span class="pcard__no">%s</span>
          <span class="pcard__body">
            <span class="pcard__title">%s</span>
            <span class="pcard__text">%s</span>
            <span class="pcard__more">Keşfet <svg class="ico" aria-hidden="true"><use href="#i-arrow-right"/></svg></span>
          </span>
        </a>''' % (o['slug'], PX.format(o['img'], 800), o['no'], E(o['name']), E(o['card'])) for o in others)
    ld = {'@context': 'https://schema.org', '@type': 'Course', 'name': p['name'], 'description': p['lead'], 'inLanguage': 'tr',
          'provider': {'@type': 'LanguageSchool', 'name': 'İngiliz Kültür Esenler', 'telephone': '+905454750444'}}
    return f'''<!DOCTYPE html>
<html lang="tr">
<head>
<!-- @include head-common -->
  <title>{name} | İngiliz Kültür Esenler</title>
  <meta name="description" content="{html.escape(p['lead'])} İngiliz Kültür Esenler.">
  <script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
</head>
<body id="top">
<!-- @include header -->

<!-- Bu sayfa tools/gen_program_pages.py ile üretilir; metni orada değiştirin. -->
<main id="icerik">
  <!-- Program başlığı: fotoğraf + lacivert katman; sayfa yolu, başlık ve kısa açıklama -->
  <section class="phero" style="background-image:url('{PX.format(p['img'], 1920)}')" aria-labelledby="page-title">
    <div class="container">
      <nav class="phero__crumbs" aria-label="Sayfa yolu">
        <ol><li><a href="index.html">Anasayfa</a></li><li><a href="egitimlerimiz.html">Eğitimlerimiz</a></li><li aria-current="page">{name}</li></ol>
      </nav>
      <h1 id="page-title">{name}</h1>
      <p class="phero__lead">{E(p['lead'])}</p>
    </div>
  </section>

  <section class="pgrid-wrap">
    <div class="container pgrid">
      <div class="pmain">
        <nav class="ptabs" aria-label="Sayfa bölümleri">
          <a href="#hakkinda">Eğitim Hakkında</a><a href="#nasil-ilerler">Nasıl İlerler</a><a href="#kimler-katilmali">Kimler Katılmalı</a>
        </nav>

        <section class="psec" id="hakkinda" aria-labelledby="hakkinda-title">
          <h2 id="hakkinda-title">Eğitim Hakkında</h2>
{about}{extra}
          <ul class="pcheck">
{checks(p['checks'])}
          </ul>
        </section>

        <section class="psec" id="nasil-ilerler" aria-labelledby="nasil-title">
          <h2 id="nasil-title">Nasıl İlerler?</h2>
          <ol class="psteps">
{steps_html}
          </ol>
        </section>

        <section class="psec" id="kimler-katilmali" aria-labelledby="kimler-title">
          <h2 id="kimler-title">Kimler Katılmalı?</h2>
          <p>{E(p['who_intro'])}</p>
          <ul class="pcheck">
{checks(p['who'])}
          </ul>
        </section>
      </div>

      <aside class="paside" aria-label="Bilgi alın">
        <div class="paside__in">
          <form class="pform" id="program-form" action="https://formsubmit.co/esenleringilizkulturr@gmail.com" method="POST" data-ajax novalidate>
            <p class="pform__eyebrow">Hemen bilgi alın</p>
            <h2 class="pform__title">Bu eğitim için <strong>sizi arayalım</strong></h2>
            <input type="hidden" name="_subject" value="Web sitesi: {name} için bilgi talebi">
            <input type="hidden" name="_template" value="table">
            <input type="hidden" name="Kaynak" value="Eğitim sayfası formu ({name})">
            <input type="text" name="_honey" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
            <div class="field ifield ifield--box">
              <label class="sr-only" for="p-name">Ad Soyad</label>
              <span class="ifield__icon" aria-hidden="true"><svg class="ico"><use href="#i-user"/></svg></span>
              <input id="p-name" name="Ad Soyad" type="text" autocomplete="name" placeholder="Adınız ve soyadınız" required minlength="3">
              <p class="field__error" id="p-name-err"></p>
            </div>
            <div class="field ifield ifield--box">
              <label class="sr-only" for="p-phone">Telefon</label>
              <span class="ifield__icon" aria-hidden="true"><svg class="ico"><use href="#i-phone"/></svg></span>
              <input id="p-phone" name="Telefon" type="tel" autocomplete="tel" inputmode="tel" placeholder="Telefon numaranız" required>
              <p class="field__error" id="p-phone-err"></p>
            </div>
            <div class="field ifield ifield--box">
              <label class="sr-only" for="p-email">E-posta (isteğe bağlı)</label>
              <span class="ifield__icon" aria-hidden="true"><svg class="ico"><use href="#i-mail"/></svg></span>
              <input id="p-email" name="E-posta" type="email" autocomplete="email" placeholder="E-posta adresiniz (isteğe bağlı)">
              <p class="field__error" id="p-email-err"></p>
            </div>
            <div class="field ifield ifield--box">
              <label class="sr-only" for="p-course">İlgilendiğiniz eğitim</label>
              <span class="ifield__icon" aria-hidden="true"><svg class="ico"><use href="#i-book"/></svg></span>
              <select id="p-course" name="Eğitim" required>
{options_for(p['course'])}
              </select>
              <p class="field__error" id="p-course-err"></p>
            </div>
            <div class="field field--check">
              <label class="check">
                <input id="p-kvkk" name="KVKK onayı" type="checkbox" value="Onaylandı" required>
                <span><a href="kvkk.html" target="_blank">KVKK aydınlatma metnini</a> okudum, benimle iletişime geçilmesini kabul ediyorum.</span>
              </label>
              <p class="field__error" id="p-kvkk-err"></p>
            </div>
            <button type="submit" class="pform__submit"><span data-label>Beni Arayın</span></button>
            <div class="form__status" role="status" aria-live="polite"></div>
          </form>

          <ul class="pfeat">
{feats}
          </ul>

          <a class="ptest" href="seviye-tespit-sinavi.html">
            <span><small>Ücretsiz · Online</small><strong>Seviye Tespit Sınavı</strong></span>
            <i><svg class="ico" aria-hidden="true"><use href="#i-arrow-right"/></svg></i>
          </a>
        </div>
      </aside>
    </div>
  </section>

  <!-- Diğer eğitimler: Eğitimlerimiz sayfasındaki fotoğraflı kartların aynısı -->
  <section class="pcards prels" aria-labelledby="prels-title">
    <div class="container">
      <div class="shead shead--light" data-wow>
        <span class="eyebrow">Diğer eğitimler</span>
        <h2 id="prels-title"><span>İlginizi çekebilecek</span> <strong>diğer programlar</strong></h2>
      </div>
      <div class="pcards__grid" data-wow>
{rel}
      </div>
    </div>
  </section>

<!-- @include hire -->

</main>

<!-- @include footer -->
<script src="assets/js/main.js" defer></script>
</body>
</html>
'''


if __name__ == '__main__':
    for i, p in enumerate(P):
        out = os.path.join(ROOT, 'src/pages', p['slug'] + '.html')
        with open(out, 'w', encoding='utf-8', newline='\n') as f:
            f.write(page(p, i))
        print('yazıldı', out)

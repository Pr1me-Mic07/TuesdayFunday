import React, {useState, useEffect, useRef} from 'react';
import styles from './StudyDetails.module.css';

const studies = {
  1: {
    title: 'World Health Organization (2009)',
    type: 'Scientific Evidence Review and Guidelines',
    scope: 'The WHO reviewed scientific evidence on indoor dampness, microbial growth, and associated health effects, including epidemiological, clinical, and toxicological research.',
    findings: 'The review identified increased risks of respiratory symptoms, allergies, asthma, and immune system disturbances. It emphasizes preventing persistent indoor dampness and microbial growth as an important measure for protecting occupants’ health.'
  },

  2: {
    title: 'California Department of Public Health (2016)',
    type: 'Evidence-Based Public Health Statement',
    scope: 'The CDPH evaluated scientific evidence concerning indoor dampness and mold in residential buildings, schools, workplaces, and other indoor environments.',
    findings: 'Visible water damage, damp materials, visible mold, and mold odor indicate increased respiratory health risks, including asthma, respiratory infections, and coughing. The department recommends identifying moisture sources and promptly drying or removing affected materials rather than relying on mold testing.'
  },

  3: {
    title: 'Franzoi et al. (2023)',
    type: 'Systematic Literature Review',
    scope: 'Following PRISMA guidelines, the researchers reviewed 36 articles published between January 2010 and September 2020, examining relationships between housing conditions and psychological distress among higher education students.',
    findings: 'Housing dissatisfaction was associated with higher levels of depressive symptoms. Environmental disturbances, including noise and light, were also associated with poorer sleep quality. The review highlights the importance of considering housing conditions when addressing student mental health.'
  },

  4: {
    title: 'Gatto et al. (2024)',
    type: 'State-of-the-Science Review',
    scope: 'The researchers identified 1,169 records and reviewed 19 eligible observational studies published between 2003 and 2023, examining residential dampness and mold exposure in relation to mental health.',
    findings: 'The reviewed studies generally identified associations with depression, stress, and anxiety among adults, as well as emotional difficulties among children.',
    limitation: 'Methodological limitations prevent firm conclusions about causation.'
  },

  5: {
    title: 'Kornbluh et al. (2022)',
    type: 'University Student Survey',
    scope: 'Using random cluster sampling, researchers surveyed 1,416 university students in Fall 2019 and matched survey responses with institutional GPA records. Housing insecurity was measured using eight indicators, including difficulties paying rent, overcrowding, and eviction.',
    findings: 'Students experiencing housing insecurity or homelessness were more likely to have lower GPAs and poorer mental health outcomes.',
    limitation: 'The study examined housing insecurity rather than individual maintenance problems.'
  }
};

export default function StudyDetails({
  study,
  label = 'Study details'
}) {
  const data = studies[study];
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const root = useRef(null);
  const button = useRef(null);

  const open = hovered || pinned;

  function close() {
    setHovered(false);
    setPinned(false);
  }

  useEffect(() => {
    if (!open) return;

    function handleEscape(event) {
      if (event.key === 'Escape') {
        close();

        if (root.current?.contains(document.activeElement)) {
          button.current?.focus();
        }
      }
    }

    function handleOutsideClick(event) {
      if (!root.current?.contains(event.target)) {
        close();
      }
    }

    document.addEventListener('keydown', handleEscape);
    document.addEventListener('pointerdown', handleOutsideClick);

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener(
        'pointerdown',
        handleOutsideClick
      );
    };
  }, [open]);

  return (
    <div
      ref={root}
      className={styles.wrapper}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') {
          setHovered(true);
        }
      }}
      onPointerLeave={() => setHovered(false)}
    >
      <button
        ref={button}
        type="button"
        className={styles.trigger}
        aria-expanded={open}
        aria-controls={`study-details-${study}`}
        onClick={() => {
          if (pinned) {
            close();
          } else {
            setPinned(true);
          }
        }}
      >
        <span aria-hidden="true">ⓘ</span> {label}
      </button>

      <div
        id={`study-details-${study}`}
        className={styles.panel}
        hidden={!open}
      >
        <div className={styles.header}>
          {data.title}
        </div>

        <div className={styles.type}>
          {data.type}
        </div>

        <div className={styles.section}>
          <strong>Research Scope</strong>
          <p>{data.scope}</p>
        </div>

        <div className={styles.section}>
          <strong>Key Findings</strong>
          <p>{data.findings}</p>
        </div>

        {data.limitation && (
          <div className={styles.section}>
            <strong>Limitation</strong>
            <p>{data.limitation}</p>
          </div>
        )}

        <a
          className={styles.reference}
          href={`#ref-${study}`}
          onClick={close}
        >
          View reference [{study}] →
        </a>
      </div>
    </div>
  );
}

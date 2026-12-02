/**
 * PortalLessonLocation (js/shared/lesson-location.js)
 * Deep authoritative location parsing, alias normalization, ambiguity resolution,
 * and canonical URL generation for the unified Database Systems lesson workspace.
 *
 * Owned by Issue #34 under Epic #27.
 */
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory();
  } else {
    root.PortalLessonLocation = factory().PortalLessonLocation;
    root.createLessonLocation = factory().createLessonLocation;
  }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const BRIDGE_REGEX = /^[\w.-]+$/;
  const CHECK_REGEX = /^[\w-]+$/;

  // The old session numbered fragment targets first (including the shell's skip
  // link), then section[id] elements. Chapter 2 used articles for its topics.
  const LEGACY_SECTION_ANCHORS = {
    '2': ['topic-block-1', 'topic-block-1', 'topic-block-2', 'topic-block-3', 'topic-block-4', 'topic-block-5', 'topic-block-6', 'topic-block-add', 'practice'],
    '3': ['topic-block-1']
  };

  function legacySectionAnchor(lectureKey, sectionNumber) {
    const number = Number(sectionNumber);
    if (!Number.isSafeInteger(number) || number < 1) return null;
    return LEGACY_SECTION_ANCHORS[resolveLectureKey(lectureKey)]?.[number - 1] ?? null;
  }

  function legacySectionLocation(anchor, source) {
    const isPractice = anchor === 'practice';
    return {
      view: isPractice ? 'practice' : 'topics',
      topicId: isPractice ? null : anchor.slice('topic-'.length),
      slideNum: null,
      tab: isPractice ? 'quiz' : 'explanation',
      anchor,
      source
    };
  }

  function normalizeAnchor(raw) {
    if (typeof raw !== 'string') return null;
    let trimmed = raw.trim();
    if (!trimmed) return null;
    if (trimmed.startsWith('#')) trimmed = trimmed.slice(1);
    if (!trimmed) return null;

    // Reject dangerous or invalid schemes/characters
    if (/[/\\?&=<>"'`\s]/.test(trimmed)) return null;

    // Practice / Quiz aliases
    if (trimmed === 'practice' || trimmed === 'practice-hub' || trimmed === 'quiz' || trimmed === 'quiz-section') {
      return 'practice';
    }

    // Tab aliases
    if (trimmed === 'explanation' || trimmed === 'tab-explanation') return 'explanation';
    if (trimmed === 'original' || trimmed === 'tab-original') return 'original';

    // Slide aliases
    const slideMatch = trimmed.match(/^(?:slide(?:-card)?[:\-_]?|slide-)(-?\d+)$/i);
    if (slideMatch) {
      const num = Number(slideMatch[1]);
      return (Number.isSafeInteger(num) && num > 0) ? 'slide-' + num : null;
    }

    // Topic block aliases
    if (trimmed === 'mainContainer' || trimmed === 'topic-mainContainer') return 'topic-block-1';
    // Earlier workspace builds could save this alias after opening #block-add.
    if (trimmed === 'topic-add') return 'topic-block-add';
    const topicMatch = trimmed.match(/^(topic[:\-_]?block[:\-_]?|topic[:\-_]|block[:\-_]|section[:\-_]|sec[:\-_])(\d+|[\w-]+)$/i);
    if (topicMatch) {
      let id = topicMatch[2];
      if (/block/i.test(topicMatch[1]) || /^\d+$/.test(id)) id = 'block-' + id;
      if (id.startsWith('topic-')) id = id.slice(6);
      return 'topic-' + id;
    }

    // General alphanumeric anchor check
    if (BRIDGE_REGEX.test(trimmed)) {
      return trimmed;
    }

    return null;
  }

  function formatBridgeAnchor(type, id) {
    if (type === 'topic') {
      if (id === null || id === undefined) return 'topic-block-1';
      let str = String(id).trim();
      if (str.startsWith('#')) str = str.slice(1);
      if (/^\d+$/.test(str)) str = 'block-' + str;
      if (!str.startsWith('topic-')) str = 'topic-' + str;
      return BRIDGE_REGEX.test(str) ? str : 'topic-block-1';
    }
    if (type === 'slide') {
      const num = Number(id);
      const safeNum = Number.isSafeInteger(num) && num > 0 ? num : 1;
      return 'slide-' + safeNum;
    }
    if (type === 'practice') return 'practice';
    if (type === 'explanation') return 'explanation';
    if (type === 'original') return 'original';

    const normalized = normalizeAnchor(String(id || ''));
    return normalized && BRIDGE_REGEX.test(normalized) ? normalized : '';
  }

  function validateBridge(bridge) {
    if (!bridge || typeof bridge !== 'object') return { ok: false, reason: 'invalid_object' };
    if (bridge.version !== 1) return { ok: false, reason: 'unsupported_version' };
    if (typeof bridge.anchor !== 'string') return { ok: false, reason: 'invalid_anchor_type' };
    if (bridge.anchor && !BRIDGE_REGEX.test(bridge.anchor)) return { ok: false, reason: 'invalid_anchor_format' };
    if (typeof bridge.updatedAt !== 'string') return { ok: false, reason: 'invalid_updatedAt_type' };
    if (bridge.updatedAt && !Number.isFinite(Date.parse(bridge.updatedAt))) return { ok: false, reason: 'invalid_timestamp' };
    if (!Array.isArray(bridge.checks)) return { ok: false, reason: 'invalid_checks_type' };
    if (bridge.checks.some(c => typeof c !== 'string' || !CHECK_REGEX.test(c))) return { ok: false, reason: 'invalid_check_id' };

    const allowed = ['version', 'anchor', 'updatedAt', 'checks'];
    if (Object.keys(bridge).some(k => !allowed.includes(k))) return { ok: false, reason: 'unknown_fields' };

    return { ok: true, bridge };
  }

  function resolveLectureKey(raw) {
    if (raw === null || raw === undefined || raw === '') return null;
    const str = String(raw).trim();
    const lower = str.toLowerCase();
    if (lower === '2' || lower === '3') return lower;
    if (
      lower === 'db-lec2' ||
      lower === 'chapter-1' ||
      lower === 'chapter1' ||
      lower === 'lecture-2' ||
      lower === 'lecture2' ||
      lower === 'database-systems/2' ||
      lower.includes('chapter-1') ||
      lower.includes('chapter1') ||
      lower.includes('lecture-2') ||
      lower.includes('db-lec2') ||
      lower.includes('lecture=2')
    ) return '2';
    if (
      lower === 'db-lec3' ||
      lower === 'chapter-2' ||
      lower === 'chapter2' ||
      lower === 'lecture-3' ||
      lower === 'lecture3' ||
      lower === 'database-systems/3' ||
      lower.includes('chapter-2') ||
      lower.includes('chapter2') ||
      lower.includes('lecture-3') ||
      lower.includes('db-lec3') ||
      lower.includes('lecture=3')
    ) return '3';
    try {
      const parsed = JSON.parse(str);
      if (Array.isArray(parsed) && parsed[0] === 'database-systems') {
        const id = String(parsed[2]);
        if (id === '2' || id === '3') return id;
      }
    } catch (_) {}
    return null;
  }

  function resolveLocation(options = {}) {
    const { url, lastUsed, studyItem, bridge, lectureKey } = options;

    // 1. Explicit URL check (URL wins)
    if (url) {
      let urlObj = null;
      try {
        if (typeof url === 'string') {
          urlObj = new URL(url, 'http://localhost/');
        } else if (url && typeof url.href === 'string') {
          urlObj = new URL(url.href, 'http://localhost/');
        }
      } catch (_) {}

      if (urlObj) {
        const hash = urlObj.hash ? urlObj.hash.slice(1) : '';
        const params = urlObj.searchParams;
        const tabParam = params.get('tab');

        // Slide parameter
        const slideParam = params.get('slide');
        if (slideParam && tabParam !== 'quiz') {
          const num = Number(slideParam);
          if (Number.isSafeInteger(num) && num > 0) {
            return {
              view: 'slides',
              topicId: null,
              slideNum: num,
              tab: tabParam === 'original' ? 'original' : 'explanation',
              anchor: 'slide-' + num,
              source: 'url'
            };
          }
        }

        // View parameter
        const viewParam = params.get('view');
        if (tabParam === 'quiz' || viewParam === 'practice' || hash === 'practice' || hash === 'practice-hub' || hash === 'quiz' || hash === 'quiz-section') {
          return {
            view: 'practice',
            topicId: null,
            slideNum: null,
            tab: 'quiz',
            anchor: 'practice',
            source: 'url'
          };
        }
        if (viewParam === 'slides') {
          return {
            view: 'slides',
            topicId: null,
            slideNum: 1,
            tab: tabParam === 'original' ? 'original' : 'explanation',
            anchor: 'slide-1',
            source: 'url'
          };
        }

        // Section parameter
        const key = lectureKey || resolveLectureKey(params.get('lecture')) || resolveLectureKey(urlObj.pathname);
        const sectionAnchor = legacySectionAnchor(key, params.get('section'));
        if (sectionAnchor) return legacySectionLocation(sectionAnchor, 'url');

        // Hash or legacy ?anchor= parameter check
        const rawTarget = hash || params.get('anchor') || '';
        if (rawTarget) {
          const normHash = normalizeAnchor(rawTarget);
          if (normHash) {
            if (normHash === 'practice') {
              return {
                view: 'practice',
                topicId: null,
                slideNum: null,
                tab: 'quiz',
                anchor: 'practice',
                source: 'url'
              };
            }
            if (normHash === 'original') {
              return {
                view: 'slides',
                topicId: null,
                slideNum: 1,
                tab: 'original',
                anchor: 'slide-1',
                source: 'url'
              };
            }
            if (normHash === 'explanation') {
              return {
                view: 'topics',
                topicId: 'block-1',
                slideNum: null,
                tab: 'explanation',
                anchor: 'topic-block-1',
                source: 'url'
              };
            }
            if (normHash.startsWith('slide-')) {
              const num = Number(normHash.slice(6));
              if (Number.isSafeInteger(num) && num > 0) {
                return {
                  view: 'slides',
                  topicId: null,
                  slideNum: num,
                  tab: tabParam === 'original' ? 'original' : 'explanation',
                  anchor: normHash,
                  source: 'url'
                };
              }
            }
            if (normHash.startsWith('topic-')) {
              const topicId = normHash.slice(6);
              return {
                view: 'topics',
                topicId,
                slideNum: null,
                tab: 'explanation',
                anchor: normHash,
                source: 'url'
              };
            }
            return {
              view: 'topics',
              topicId: normHash,
              slideNum: null,
              tab: 'explanation',
              anchor: normHash,
              source: 'url'
            };
          }
        }
        if (viewParam === 'topics') {
          return {
            view: 'topics',
            topicId: 'block-1',
            slideNum: null,
            tab: 'explanation',
            anchor: 'topic-block-1',
            source: 'url'
          };
        }
        if (tabParam === 'original') {
          return {
            view: 'slides',
            topicId: null,
            slideNum: 1,
            tab: 'original',
            anchor: 'slide-1',
            source: 'url'
          };
        }
      }
    }

    // 2. Saved state disambiguation
    const validBridge = validateBridge(bridge).ok ? bridge : null;
    const actionId = lastUsed?.actionId;
    const reader = studyItem?.reader;
    const bridgeAnchor = validBridge?.anchor ? normalizeAnchor(validBridge.anchor) : null;

    // Check timestamps for disambiguation (guard NaN)
    const parsedBridgeTime = validBridge?.updatedAt ? Date.parse(validBridge.updatedAt) : NaN;
    const parsedReaderTime = reader?.updatedAt ? Date.parse(reader.updatedAt) : NaN;
    const bridgeTime = Number.isFinite(parsedBridgeTime) ? parsedBridgeTime : 0;
    const readerTime = Number.isFinite(parsedReaderTime) ? parsedReaderTime : 0;
    const bridgeIsNewer = bridgeTime > 0 && bridgeTime > readerTime;
    const readerIsNewer = readerTime > 0 && readerTime > bridgeTime;

    function resolveBridgeAnchor(anchorValue) {
      if (anchorValue === 'practice') {
        return {
          view: 'practice',
          topicId: null,
          slideNum: null,
          tab: 'quiz',
          anchor: 'practice',
          source: 'bridge'
        };
      }
      if (anchorValue === 'original') {
        return {
          view: 'slides',
          topicId: null,
          slideNum: 1,
          tab: 'original',
          anchor: 'slide-1',
          source: 'bridge'
        };
      }
      if (anchorValue === 'explanation') {
        return {
          view: 'topics',
          topicId: 'block-1',
          slideNum: null,
          tab: 'explanation',
          anchor: 'topic-block-1',
          source: 'bridge'
        };
      }
      if (anchorValue.startsWith('slide-')) {
        const num = Number(anchorValue.slice(6));
        if (Number.isSafeInteger(num) && num > 0) {
          return {
            view: 'slides',
            topicId: null,
            slideNum: num,
            tab: Number(reader?.slideId) === num && reader.tab === 'original' ? 'original' : 'explanation',
            anchor: anchorValue,
            source: 'bridge'
          };
        }
        return null;
      }
      const topicId = anchorValue.startsWith('topic-') ? anchorValue.slice(6) : anchorValue;
      return {
        view: 'topics',
        topicId,
        slideNum: null,
        tab: 'explanation',
        anchor: anchorValue.startsWith('topic-') ? anchorValue : 'topic-' + anchorValue,
        source: 'bridge'
      };
    }

    // Originating action check
    if (actionId === 'standalone-study' || (!actionId && bridgeIsNewer)) {
      if (bridgeAnchor) {
        const resolved = resolveBridgeAnchor(bridgeAnchor);
        if (resolved) return resolved;
      }

      // Standalone wrote section index + 1 to reader.slideId
      if (reader?.tab === 'explanation') {
        const sectionAnchor = legacySectionAnchor(lectureKey || lastUsed?.key, reader.slideId);
        if (sectionAnchor) return legacySectionLocation(sectionAnchor, 'reader');
      }
    }

    if (actionId === 'internal-study' || (!actionId && readerIsNewer)) {
      if (reader?.tab === 'quiz') {
        return {
          view: 'practice',
          topicId: null,
          slideNum: null,
          tab: 'quiz',
          anchor: 'practice',
          source: 'reader'
        };
      }
      if (reader && reader.slideId !== undefined && reader.slideId !== null) {
        const slideNum = Number(reader.slideId);
        if (Number.isSafeInteger(slideNum) && slideNum > 0) {
          return {
            view: 'slides',
            topicId: null,
            slideNum,
            tab: reader.tab === 'original' ? 'original' : 'explanation',
            anchor: 'slide-' + slideNum,
            source: 'reader'
          };
        }
      }
    }

    // If bridge has explicit anchor even without lastUsed
    if (bridgeAnchor) {
      const resolved = resolveBridgeAnchor(bridgeAnchor);
      if (resolved) return resolved;
    }

    // Reader fallback if present
    if (reader) {
      if (reader.tab === 'quiz') {
        return {
          view: 'practice',
          topicId: null,
          slideNum: null,
          tab: 'quiz',
          anchor: 'practice',
          source: 'reader'
        };
      }
      const num = Number(reader.slideId);
      if ((actionId !== 'standalone-study' || reader.tab === 'original') && Number.isSafeInteger(num) && num > 0) {
        return {
          view: 'slides',
          topicId: null,
          slideNum: num,
          tab: reader.tab === 'original' ? 'original' : 'explanation',
          anchor: 'slide-' + num,
          source: 'reader'
        };
      }
    }

    // Default honest fallback
    return {
      view: 'topics',
      topicId: 'block-1',
      slideNum: null,
      tab: 'explanation',
      anchor: 'topic-block-1',
      source: 'default',
      isAmbiguous: Boolean(options && (bridge || studyItem || lastUsed))
    };
  }

  function toWorkspaceUrl(lectureKey, locationOptions, baseUrl) {
    let rawKey = lectureKey;
    let options = locationOptions || {};

    if (typeof locationOptions === 'string') {
      try {
        const u = new URL(locationOptions, 'http://localhost/');
        if (!rawKey) rawKey = resolveLectureKey(u.pathname);
        const hash = u.hash ? u.hash.slice(1) : '';
        const params = u.searchParams;
        options = {
          anchor: hash || params.get('anchor') || undefined,
          slide: params.get('slide') || undefined,
          section: params.get('section') || undefined,
          view: params.get('view') || undefined,
          tab: params.get('tab') || undefined
        };
        if (hash === 'quiz-section' || hash === 'quiz' || hash === 'practice') {
          options.view = 'practice';
        }
      } catch (_) {
        options = {};
      }
    }

    const key = resolveLectureKey(rawKey) || '2';
    const params = new URLSearchParams();
    params.set('lecture', key);

    let hash = '';

    if (options.view === 'practice' || options.tab === 'quiz' || options.anchor === 'practice' || options.anchor === 'quiz-section') {
      params.set('view', 'practice');
    } else if (options.slide !== undefined && options.slide !== null) {
      const num = Number(options.slide);
      if (Number.isSafeInteger(num) && num > 0) {
        params.set('slide', String(num));
      }
    } else if (options.section !== undefined && options.section !== null) {
      const anchor = legacySectionAnchor(key, options.section);
      if (anchor === 'practice') params.set('view', 'practice');
      else if (anchor) hash = '#' + anchor;
    } else if (options.anchor) {
      const norm = normalizeAnchor(options.anchor);
      if (norm) {
        if (norm === 'practice') {
          params.set('view', 'practice');
        } else if (norm === 'original') {
          params.set('tab', 'original');
        } else if (norm === 'explanation') {
          // Canonical topics explanation view without redundant #explanation fragment
        } else if (norm.startsWith('slide-')) {
          const num = Number(norm.slice(6));
          if (Number.isSafeInteger(num) && num > 0) params.set('slide', String(num));
        } else {
          hash = '#' + norm;
        }
      }
    } else if (options.view === 'topics') {
      params.set('view', 'topics');
    }
    if (options.tab === 'original' && params.get('view') !== 'practice') params.set('tab', 'original');

    let basePath = 'study/db/lesson.html';
    if (baseUrl) {
      try {
        const b = new URL(baseUrl, 'http://localhost/');
        if (b.pathname.includes('/study/db/')) {
          basePath = 'lesson.html';
        }
      } catch (_) {}
    }

    return basePath + '?' + params.toString() + hash;
  }

  function createLessonLocation(context = {}) {
    return {
      normalizeAnchor,
      formatBridgeAnchor,
      validateBridge,
      resolveLectureKey,
      resolveLocation,
      toWorkspaceUrl
    };
  }

  const defaultInstance = createLessonLocation();

  return {
    PortalLessonLocation: defaultInstance,
    createLessonLocation
  };
});

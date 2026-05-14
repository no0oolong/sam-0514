/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import ToolbarHeaderWrapper from '@/common/components/toolbar/ToolbarHeaderWrapper';
import useVideoEffect from '@/common/components/video/editor/useVideoEffect';
import {
  EffectIndex,
  effectPresets,
} from '@/common/components/video/effects/Effects';
import {BLUE_PINK_FILL} from '@/theme/gradientStyle';
import {MagicWandFilled} from '@carbon/icons-react';
import {useCallback, useRef} from 'react';
import {Button} from 'react-daisyui';

export default function EffectsToolbarHeader() {
  const preset = useRef(0);
  const setEffect = useVideoEffect();

  const handleTogglePreset = useCallback(() => {
    preset.current++;
    const [background, highlight] =
      effectPresets[preset.current % effectPresets.length];
    setEffect(background.name, EffectIndex.BACKGROUND, {
      variant: background.variant,
    });
    setEffect(highlight.name, EffectIndex.HIGHLIGHT, {
      variant: highlight.variant,
    });
  }, [setEffect]);

  return (
    <ToolbarHeaderWrapper
      title="添加效果"
      description="为已选对象和背景应用视觉效果。重复点击同一效果可以切换不同变体。"
      bottomSection={
        <div className="flex mt-1">
          <Button
            color="ghost"
            className={`inline-flex h-11 min-w-[132px] items-center justify-center gap-2 whitespace-nowrap !rounded-full border-none bg-black !px-5 text-sm font-semibold text-white hover:!bg-gradient-to-br ${BLUE_PINK_FILL}`}
            onClick={handleTogglePreset}>
            <span>随机效果</span>
            <MagicWandFilled size={20} className="shrink-0 text-white" />
          </Button>
        </div>
      }
      className="pb-4"
    />
  );
}
